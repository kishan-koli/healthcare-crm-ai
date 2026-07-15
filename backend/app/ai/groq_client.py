import os
from groq import Groq
from dotenv import load_dotenv
from app.ai.langgraph_agent import generate_ai_summary

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# def generate_summary(text: str):

#     response = client.chat.completions.create(

#         model="llama-3.3-70b-versatile",

#         messages=[
#             {
#                 "role": "system",
#                 "content": "You are a medical CRM assistant. Summarize doctor interaction in 3-4 lines."
#             },
#             {
#                 "role": "user",
#                 "content": text
#             }
#         ]
#     )

def generate_summary(text: str):
    return generate_ai_summary(text)


    # return response.choices[0].message.content