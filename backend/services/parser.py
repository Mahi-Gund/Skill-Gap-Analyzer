import io
import PyPDF2
import re

# A comprehensive list of common tech, engineering, business, and vocational skills for demonstration
KNOWN_SKILLS = [
    # Technical & Developer Skills
    "python", "java", "c++", "javascript", "react", "node.js", "sql",
    "machine learning", "data analysis", "nlp", "aws", "docker",
    "kubernetes", "git", "scikit-learn", "tensorflow", "pytorch",
    "fastapi", "flask", "django", "html", "css", "agile",
    "linux", "ci/cd", "terraform", "figma", "wireframing",
    "prototyping", "user research", "jira", "scrum",
    "product strategy", "communication",
    
    # Engineering & Professional Skills from UCF images
    "sap2000", "autocad", "table saw", "band saw", "drill press", "basic construction",
    "construction", "c programming", "bash", "visual studio", "netbeans",
    "android studio", "mysql", "hadoop", "maven", "powershell", "ajax", "lamp stack",
    "spring framework", "drupal", "assembly", "visual basic", "avenue", "matlab",
    "arcview", "spanish", "minitab", "ampl", "cplex", "creole", "excel", "vba",
    "remodeling", "painting", "dry wall", "laying tile", "leadership", "project coordination",
    "budgeting", "cost analysis", "team collaboration", "customer service",
    
    # Newly added from UCF images
    "data structures", "algorithms", "binary search", "quicksort", "dijkstra's algorithm",
    "backtracking", "divide-and-conquer", "systems architecture", "caching", "paging",
    "cpu scheduling", "virtual memory", "threads", "monitors", "inter-process communication",
    "microprocessors", "feedback control systems", "digital signal processing", "fields and waves",
    "communication systems", "simio", "c"
]

def extract_text_from_pdf(file_bytes: bytes) -> str:
    reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
    text = ""
    for page in reader.pages:
        extracted = page.extract_text()
        if extracted:
            text += extracted + "\n\f\n"
    return text

def extract_name(text: str) -> str:
    # Split text into pages using the form feed delimiter
    pages = [p.strip() for p in text.split('\f') if p.strip()]
    
    exclude_keywords = [
        "resume", "curriculum vitae", "curriculum", "vitae", "summary", 
        "page", "engineering", "ucf", "experiential learning", "experiential", 
        "learning", "university", "orlando", "phone", "email", "address",
        "linkedin", "objective", "education", "skills", "projects", "experience",
        "table of contents", "overall objective", "handbook", "sample"
    ]
    
    for page in pages:
        # Check if the page is a cover/preamble page
        lower_page = page.lower()
        if "table of contents" in lower_page or "the overall objective of your resume" in lower_page or "developed to help ucf students" in lower_page:
            continue
            
        lines = [line.strip() for line in page.split('\n') if line.strip()]
        for line in lines[:6]:  # Look at the first 6 lines of the non-cover page
            # Check if it has alphabetical characters
            if not re.search(r'[a-zA-Z]', line):
                continue
                
            lower_line = line.lower()
            
            # Exclude contact info, layout text, or cover page leftovers
            if any(kw in lower_line for kw in exclude_keywords):
                continue
                
            # Exclude if it looks like an email or URL
            if "@" in line or "http" in lower_line or ".com" in lower_line:
                continue
                
            # Exclude if it has digits (usually phone/address/GPA)
            if any(c.isdigit() for c in line if c not in [' ', '-', '(', ')', '+']):
                continue
                
            # Names are usually 1 to 4 words
            words = line.split()
            if 1 <= len(words) <= 4:
                # Let's clean the name: remove punctuation at start/end
                cleaned = re.sub(r'^[^a-zA-Z]+|[^a-zA-Z]+$', '', line)
                if cleaned:
                    # Check if it's not a common major or section name
                    if cleaned.lower() not in ["civil engineering", "computer science", "electrical engineering", "industrial engineering", "mechanical engineering", "information technology"]:
                        return cleaned
                        
    return "User"

def extract_skills(text: str) -> list:
    text_lower = text.lower()
    found_skills = set()
    
    # 1. Match against known dictionary of skills
    for skill in KNOWN_SKILLS:
        # Special handling for c++ since ++ has special characters
        if skill == "c++":
            if "c++" in text_lower or "c/c++" in text_lower:
                found_skills.add("c++")
            continue
        
        # Simple word boundary regex to avoid partial matches
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, text_lower):
            found_skills.add(skill)
            
    # 2. Section-based parsing (fallback/hybrid approach)
    # This matches the "SKILLS" section and extracts terms listed in it
    skills_sections = re.finditer(r'\b(?:skills|technical skills|skills summary|skills & expertise|skills & tools)\b', text, re.IGNORECASE)
    
    skip_verbs = {
        "developed", "created", "designed", "implemented", "managed", "worked", 
        "analyzed", "experience", "understanding", "knowledge", "using", "with", 
        "proficient", "intermediate", "expert", "beginner", "advanced", "skills"
    }
    
    for section_match in skills_sections:
        start_idx = section_match.end()
        # Find next section header to determine end of SKILLS section
        next_headers = [
            r'\bprojects\b', r'\bacacademic projects\b', r'\bacademic projects\b', r'\bexperience\b', 
            r'\bwork experience\b', r'\bemployment\b', r'\beducation\b', r'\brelevant coursework\b', 
            r'\bleadership\b', r'\borganizations\b', r'\bactivities\b', r'\bahonors\b', r'\bawards\b', 
            r'\bsummary\b', r'\bobjective\b', r'\bengineering experience\b'
        ]
        next_pattern = '|'.join(next_headers)
        next_match = re.search(next_pattern, text[start_idx:], re.IGNORECASE)
        
        if next_match:
            skills_text = text[start_idx:start_idx + next_match.start()]
        else:
            skills_text = text[start_idx:start_idx + 1000]
            
        for line in skills_text.split('\n'):
            line = line.strip()
            # If we hit another page boundary or empty line, skip
            if not line or '\f' in line:
                continue
            
            # Split by common separators: commas, semicolons, vertical bars, bullet symbols, ' and ' (whitespace surrounded)
            parts = re.split(r'[,;•▪\t|]|\s+and\s+', line)
            for part in parts:
                # Clean up leading/trailing punctuation/filler words
                part = re.sub(r'^(?:proficient in|familiar with|knowledge of|intermediate in|intermediate knowledge in|basic|fluent|conversational|computer:?|programming:?|software:?|language:?|developer tools:?|systems knowledge:?|development techniques:?|\s*[-*▪•: ]\s*)+', '', part, flags=re.IGNORECASE)
                part = part.lstrip(":-*▪• \t")
                part = part.strip()
                # Clean trailing punctuation
                part = re.sub(r'[.:!]$', '', part)
                part = part.strip()
                
                # Check length to ensure it's a skill and not a long description
                if part and 1 < len(part) < 40:
                    if re.search(r'[a-zA-Z0-9]', part):
                        part_lower = part.lower()
                        
                        # Filter out sentences and descriptions starting with verbs
                        words = part_lower.split()
                        if words and words[0] in skip_verbs:
                            continue
                        if len(words) > 4:
                            continue
                            
                        # Clean up c/c++ to c++ if appropriate, or handle c/c++
                        if part_lower == "c/c++":
                            found_skills.add("c++")
                            found_skills.add("c")
                        elif part_lower in ["c programming", "c language"]:
                            found_skills.add("c")
                        elif part_lower in ["c++ programming"]:
                            found_skills.add("c++")
                        elif part_lower in ["java programming"]:
                            found_skills.add("java")
                        else:
                            found_skills.add(part_lower)
                            
    # Deduplicate and normalize to canonical skill names
    normalized_skills = set()
    for skill in found_skills:
        s = skill.strip().lower()
        if s in ["c programming", "c language"]:
            normalized_skills.add("c")
        elif s in ["c++ programming"]:
            normalized_skills.add("c++")
        elif s in ["java programming"]:
            normalized_skills.add("java")
        elif s in ["djikstra's algorithm", "dijkstra's algorithm"]:
            normalized_skills.add("dijkstra's algorithm")
        elif s == "apache hadoop":
            normalized_skills.add("hadoop")
        elif s == "apache maven":
            normalized_skills.add("maven")
        elif s == "microsoft powershell":
            normalized_skills.add("powershell")
        elif s in ["divide-", "conquer", "development techniques", "developer tools"]:
            # Skip invalid split fragments or section headings
            continue
        else:
            normalized_skills.add(s)
            
    return sorted(list(normalized_skills))
