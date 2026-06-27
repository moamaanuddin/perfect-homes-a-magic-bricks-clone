from fastapi import FastAPI, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, database
from database import engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="PerfectHomes API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/properties")
def get_properties(
    city: str = Query(None),
    type: str = Query(None), # rent or buy
    max_budget: float = Query(None),
    db: Session = Depends(database.get_db)
):
    query = db.query(models.Property)
    if city:
        query = query.filter(models.Property.city.ilike(f"%{city}%"))
    if type:
        query = query.filter(models.Property.type.ilike(type))
    if max_budget:
        query = query.filter(models.Property.price <= max_budget)
    return query.all()

@app.get("/api/properties/{property_id}")
def get_property(property_id: int, db: Session = Depends(database.get_db)):
    from fastapi import HTTPException
    prop = db.query(models.Property).filter(models.Property.id == property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    return prop
