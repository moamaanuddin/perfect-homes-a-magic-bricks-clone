from database import SessionLocal, engine
import models
import random

def seed():
    models.Base.metadata.drop_all(bind=engine)
    models.Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    cities = ["Hyderabad", "Bangalore"]
    types = ["rent", "buy"]
    
    images = [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=800"
    ]
    
    adjectives = ["Luxury", "Cozy", "Modern", "Spacious", "Premium", "Affordable", "Beautiful", "Stunning"]
    property_types = ["Apartment", "Villa", "Independent House", "Studio", "Penthouse", "Flat"]

    # Generate exactly 10 properties for each city (5 rent, 5 buy) to match the requirement of "10 cards each for each property [city]"
    # Wait, the user said "10 cards each". Let's do 10 rent and 10 buy for each city just to be generous.
    for city in cities:
        for p_type in types:
            for i in range(10): # 10 of each type per city = 40 total, 20 per city
                beds = random.randint(1, 5)
                baths = max(1, beds - random.randint(0, 1))
                area = random.randint(500, 5000)
                
                if p_type == "rent":
                    price = random.randint(15000, 150000)
                else:
                    price = random.randint(4000000, 50000000)
                    
                title = f"{random.choice(adjectives)} {beds}BHK {random.choice(property_types)} in {city}"
                
                prop = models.Property(
                    title=title,
                    city=city,
                    type=p_type,
                    price=price,
                    bedrooms=beds,
                    bathrooms=baths,
                    area=area,
                    image_url=random.choice(images),
                    description=f"This is a fantastic {p_type} opportunity in {city}. Featuring {beds} bedrooms and {baths} bathrooms, this property spans {area} sqft of meticulously designed living space. Enjoy premium amenities, great neighborhood connectivity, and a beautiful view. Perfect for families or professionals looking for a new home. Don't miss out on this amazing property!"
                )
                db.add(prop)
                
    db.commit()
    print("Database seeded with 40 properties (20 per city).")

if __name__ == "__main__":
    seed()
