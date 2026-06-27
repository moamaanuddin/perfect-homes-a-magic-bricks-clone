from sqlalchemy import Column, Integer, String, Float
from database import Base

class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    city = Column(String, index=True)
    type = Column(String, index=True) # rent or buy
    price = Column(Float, index=True)
    image_url = Column(String)
    bedrooms = Column(Integer)
    bathrooms = Column(Integer)
    area = Column(Integer) # in sq ft
    description = Column(String)
