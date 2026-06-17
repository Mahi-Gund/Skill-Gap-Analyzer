from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def calculate_gap(current_skills: list, target_skills: list) -> dict:
    """
    Compares current skills against target skills.
    Returns missing skills and a similarity score.
    """
    current_set = set([s.lower() for s in current_skills])
    target_set = set([s.lower() for s in target_skills])

    missing_skills = list(target_set - current_set)
    matched_skills = list(target_set & current_set)

    # Calculate a simple match percentage
    if not target_set:
        match_score = 100.0
    else:
        match_score = (len(matched_skills) / len(target_set)) * 100.0

    return {
        "match_score": round(match_score, 2),
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }

def generate_recommendations(missing_skills: list) -> list:
    """
    Generate mock recommendations based on missing skills.
    """
    recommendations = []
    for skill in missing_skills:
        recommendations.append({
            "skill": skill,
            "course": f"Advanced {skill.title()} Masterclass",
            "type": "Course",
            "duration": "4 weeks"
        })
    return recommendations
