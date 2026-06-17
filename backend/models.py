from sqlalchemy import Column, Integer, String, Text, JSON
from database import Base

class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, default="User")
    current_role = Column(String, nullable=True)
    target_role = Column(String, nullable=True)
    skills = Column(JSON, default=list) # Store parsed skills as JSON array
    resume_text = Column(Text, nullable=True)

class TargetRole(Base):
    __tablename__ = "target_roles"

    id = Column(Integer, primary_key=True, index=True)
    role_name = Column(String, unique=True, index=True)
    required_skills = Column(JSON, default=list) # e.g. ["Python", "Machine Learning", "NLP"]
