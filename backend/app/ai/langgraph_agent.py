from typing import TypedDict

from langgraph.graph import StateGraph, END
from langchain_groq import ChatGroq

from app.config import GROQ_API_KEY


llm = ChatGroq(
    groq_api_key=GROQ_API_KEY,
    model_name="llama-3.3-70b-versatile"
)


class AgentState(TypedDict):
    text: str
    summary: str


def summarize(state: AgentState):
    prompt = f"""
Summarize this doctor interaction in 4-5 lines.

{state["text"]}
"""

    response = llm.invoke(prompt)

    return {
        "summary": response.content
    }


graph = StateGraph(AgentState)

graph.add_node("summarize", summarize)

graph.set_entry_point("summarize")

graph.add_edge("summarize", END)

app = graph.compile()


def generate_ai_summary(text: str):
    result = app.invoke({
        "text": text
    })

    return result["summary"]