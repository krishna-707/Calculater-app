from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Expression(BaseModel):
    expression: str

@app.post("/calculate")
def calculate(data: Expression):
    try:
        result = eval(data.expression)
        return {"result": result}
    except:
        return {"result": "Error"}