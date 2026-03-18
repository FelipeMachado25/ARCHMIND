import streamlit as st
import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Page configuration
st.set_page_config(
    page_title="ARCHMIND | AI Architectural Copilot",
    page_icon="📐",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Custom CSS for the "Technical Dashboard" aesthetic
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;700&display=swap');

    .main {
        background-color: #E4E3E0;
        color: #141414;
        font-family: 'Inter', sans-serif;
    }
    
    .stApp {
        background-color: #E4E3E0;
    }

    h1, h2, h3 {
        text-transform: uppercase;
        letter-spacing: -0.05em;
        font-weight: 900;
        color: #141414;
    }

    .arch-card {
        background-color: white;
        padding: 2rem;
        border: 1px solid #141414;
        box-shadow: 4px 4px 0px 0px rgba(20,20,20,1);
        margin-bottom: 1.5rem;
    }

    .arch-card-dark {
        background-color: #141414;
        color: white;
        padding: 2rem;
        border: 1px solid #141414;
        box-shadow: 4px 4px 0px 0px rgba(20,20,20,0.2);
        margin-bottom: 1.5rem;
    }

    .mono {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.85rem;
    }

    .serif-italic {
        font-family: 'Playfair Display', serif;
        font-style: italic;
        font-size: 1.1rem;
        color: #4a4a4a;
    }

    .label-micro {
        font-size: 0.65rem;
        text-transform: uppercase;
        font-weight: 700;
        letter-spacing: 0.1em;
        opacity: 0.6;
    }

    .stTextArea textarea {
        border: 2px solid #141414 !important;
        box-shadow: 8px 8px 0px 0px rgba(20,20,20,1) !important;
        font-size: 1.1rem !important;
    }

    .stButton button {
        background-color: #141414 !important;
        color: white !important;
        border-radius: 0px !important;
        padding: 1rem 2rem !important;
        font-weight: 900 !important;
        text-transform: uppercase !important;
        letter-spacing: 0.1em !important;
        border: none !important;
        width: 100%;
    }

    .stButton button:hover {
        background-color: #2a2a2a !important;
    }
</style>
""", unsafe_allow_html=True)

def generate_architectural_brief(brief_text):
    model = genai.GenerativeModel("gemini-3.1-pro-preview")
    
    prompt = f"""You are ARCHMIND, an AI-native architectural design copilot. 
Transform the following natural language brief into a structured architectural output.
Follow Spanish/European building norms (CTE, Eurocodes) unless specified otherwise.

Brief: "{brief_text}"

Output format: Return ONLY a valid JSON object with the following structure:
{{
  "summary": "High-level description",
  "plan": {{ "spaces": [{{ "name": "string", "area": number, "description": "string" }}], "circulation": "string", "area": number }},
  "massing": {{ "volumes": [{{ "name": "string", "dimensions": "string", "material": "string" }}], "heights": "string" }},
  "normative": {{ "compliance": ["string"], "risks": ["string"] }},
  "materials": ["string"],
  "cost": {{ "estimate": "string", "factors": ["string"] }},
  "alternatives": ["string"],
  "refinement_instructions": ["string"]
}}"""

    response = model.generate_content(prompt, generation_config={"response_mime_type": "application/json"})
    return json.loads(response.text)

# App Logic
if 'output' not in st.session_state:
    st.session_state.output = None

# Header
st.markdown("""
    <div style="text-align: center; margin-top: 3rem; margin-bottom: 3rem;">
        <div style="display: inline-block; background: #141414; color: white; padding: 1.5rem; margin-bottom: 1.5rem; box-shadow: 8px 8px 0px 0px rgba(20,20,20,0.2);">
            <h1 style="color: white; margin: 0; font-size: 3rem;">ARCHMIND</h1>
        </div>
        <p class="serif-italic">AI-native architectural design copilot.</p>
    </div>
""", unsafe_allow_html=True)

if st.session_state.output is None:
    # Input Section
    with st.container():
        col1, col2, col3 = st.columns([1, 4, 1])
        with col2:
            brief_input = st.text_area(
                "Describe your architectural intent",
                placeholder="e.g., 'A sustainable 3-bedroom villa in Mallorca with a focus on passive cooling and local stone'...",
                height=250,
                label_visibility="collapsed"
            )
            
            st.markdown('<div class="label-micro" style="text-align: right; margin-top: 0.5rem;">ARCHITECTURAL BRIEF INPUT</div>', unsafe_allow_html=True)
            
            if st.button("GENERATE COPILOT OUTPUT"):
                if brief_input:
                    with st.spinner("ANALYZING BRIEF..."):
                        try:
                            st.session_state.output = generate_architectural_brief(brief_input)
                            st.rerun()
                        except Exception as e:
                            st.error(f"Error: {str(e)}")
                else:
                    st.warning("Please enter a brief.")

    # Footer Info
    st.markdown("<br><br><br>", unsafe_allow_html=True)
    f1, f2, f3 = st.columns(3)
    with f1:
        st.markdown("**01. INTENT**  \nTransform natural language into structured architectural logic.", unsafe_allow_html=True)
    with f2:
        st.markdown("**02. LOGIC**  \nAutomatic 2D planning, massing concepts, and normative analysis.", unsafe_allow_html=True)
    with f3:
        st.markdown("**03. TECHNICAL**  \nMaterials, sustainability, and cost factors based on EU standards.", unsafe_allow_html=True)

else:
    # Output Section
    data = st.session_state.output
    
    # Back Button
    if st.button("← BACK TO BRIEF"):
        st.session_state.output = None
        st.rerun()

    # Summary Card
    st.markdown(f"""
        <div class="arch-card">
            <div class="label-micro">PROJECT SUMMARY</div>
            <h2 style="margin-top: 0.5rem;">SUMMARY</h2>
            <p class="serif-italic">{data['summary']}</p>
        </div>
    """, unsafe_allow_html=True)

    col_left, col_right = st.columns([7, 5])

    with col_left:
        st.markdown(f"""
            <div class="arch-card">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #141414; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                    <h2 style="margin: 0;">2D PLANNING & LAYOUT</h2>
                    <div class="mono" style="background: #141414; color: white; padding: 0.2rem 0.8rem;">TOTAL AREA: {data['plan']['area']} m²</div>
                </div>
        """, unsafe_allow_html=True)
        
        for idx, space in enumerate(data['plan']['spaces']):
            st.markdown(f"""
                <div style="padding: 1rem; border: 1px solid #141414; margin-bottom: 1rem; display: flex; gap: 1rem;">
                    <div class="mono" style="opacity: 0.5;">0{idx+1}</div>
                    <div style="flex: 1;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
                            <div style="font-weight: 900; text-transform: uppercase;">{space['name']}</div>
                            <div class="mono">{space['area']} m²</div>
                        </div>
                        <div style="font-size: 0.85rem; opacity: 0.8;">{space['description']}</div>
                    </div>
                </div>
            """, unsafe_allow_html=True)
            
        st.markdown(f"""
                <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(20,20,20,0.05); border-top: 1px solid #141414;">
                    <div class="label-micro">CIRCULATION LOGIC</div>
                    <p class="serif-italic" style="font-size: 0.9rem; margin-top: 0.5rem;">{data['plan']['circulation']}</p>
                </div>
            </div>
        """, unsafe_allow_html=True)

    with col_right:
        st.markdown("""
            <div class="arch-card">
                <h2 style="border-bottom: 1px solid #141414; padding-bottom: 1rem; margin-bottom: 1.5rem;">3D MASSING CONCEPTS</h2>
                <div style="aspect-ratio: 1/1; background: #141414; display: flex; align-items: center; justify-content: center; position: relative; margin-bottom: 1.5rem;">
                    <div style="color: rgba(255,255,255,0.2); font-size: 4rem; font-weight: 900;">3D</div>
                    <div class="mono" style="position: absolute; bottom: 1rem; left: 1rem; color: white; font-size: 0.6rem;">VOLUMETRIC PREVIEW (CONCEPTUAL)</div>
                </div>
        """, unsafe_allow_html=True)
        
        st.markdown(f"""
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #141414; padding-bottom: 0.5rem; margin-bottom: 1rem;">
                <div class="label-micro">TARGET HEIGHTS</div>
                <div class="mono">{data['massing']['heights']}</div>
            </div>
        """, unsafe_allow_html=True)
        
        for vol in data['massing']['volumes']:
            st.markdown(f"""
                <div style="padding: 0.75rem; border: 1px solid #141414; margin-bottom: 0.75rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
                        <div style="font-weight: 700; font-size: 0.8rem; text-transform: uppercase;">{vol['name']}</div>
                        <div class="mono" style="font-size: 0.7rem;">{vol['dimensions']}</div>
                    </div>
                    <div class="label-micro" style="font-size: 0.55rem;">MATERIAL: {vol['material']}</div>
                </div>
            """, unsafe_allow_html=True)
        
        st.markdown("</div>", unsafe_allow_html=True)

    # Bottom Row
    c1, c2, c3 = st.columns(3)
    
    with c1:
        st.markdown("""<div class="arch-card-dark">
            <h3 style="color: white; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 1rem; margin-bottom: 1.5rem;">NORMATIVE</h3>
        """, unsafe_allow_html=True)
        st.markdown('<div class="label-micro" style="color: #4ade80;">COMPLIANCE</div>', unsafe_allow_html=True)
        for item in data['normative']['compliance']:
            st.markdown(f'<div style="font-size: 0.8rem; margin-bottom: 0.5rem;">✓ {item}</div>', unsafe_allow_html=True)
        
        st.markdown('<div class="label-micro" style="color: #fb923c; margin-top: 1rem;">RISKS</div>', unsafe_allow_html=True)
        for item in data['normative']['risks']:
            st.markdown(f'<div style="font-size: 0.8rem; margin-bottom: 0.5rem;">! {item}</div>', unsafe_allow_html=True)
        st.markdown("</div>", unsafe_allow_html=True)

    with c2:
        st.markdown("""<div class="arch-card">
            <h3 style="border-bottom: 1px solid #141414; padding-bottom: 1rem; margin-bottom: 1.5rem;">MATERIALS</h3>
        """, unsafe_allow_html=True)
        st.markdown('<div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">', unsafe_allow_html=True)
        for mat in data['materials']:
            st.markdown(f'<div style="padding: 0.2rem 0.6rem; border: 1px solid #141414; font-size: 0.65rem; font-weight: 700; text-transform: uppercase;">{mat}</div>', unsafe_allow_html=True)
        st.markdown('</div></div>', unsafe_allow_html=True)

    with c3:
        st.markdown(f"""<div class="arch-card">
            <h3 style="border-bottom: 1px solid #141414; padding-bottom: 1rem; margin-bottom: 1.5rem;">COST</h3>
            <div style="font-size: 2rem; font-weight: 900; margin-bottom: 1rem;">{data['cost']['estimate']}</div>
        """, unsafe_allow_html=True)
        for factor in data['cost']['factors']:
            st.markdown(f'<div style="font-size: 0.7rem; opacity: 0.7; margin-bottom: 0.25rem;">→ {factor}</div>', unsafe_allow_html=True)
        st.markdown("</div>", unsafe_allow_html=True)

    # Alternatives
    st.markdown("""<div class="arch-card">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div>
                <h3 style="border-bottom: 1px solid #141414; padding-bottom: 1rem; margin-bottom: 1.5rem;">ALTERNATIVES</h3>
    """, unsafe_allow_html=True)
    for alt in data['alternatives']:
        st.markdown(f'<div style="font-size: 0.85rem; padding: 0.75rem; background: rgba(20,20,20,0.05); border-left: 4px solid #141414; margin-bottom: 0.75rem;">{alt}</div>', unsafe_allow_html=True)
    
    st.markdown("""
            </div>
            <div>
                <h3 style="border-bottom: 1px solid #141414; padding-bottom: 1rem; margin-bottom: 1.5rem;">REFINEMENT</h3>
    """, unsafe_allow_html=True)
    for idx, inst in enumerate(data['refinement_instructions']):
        st.markdown(f"""
            <div style="display: flex; gap: 1rem; margin-bottom: 0.75rem; font-size: 0.85rem;">
                <div class="mono" style="background: #141414; color: white; width: 1.5rem; height: 1.5rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">{idx+1}</div>
                <div>{inst}</div>
            </div>
        """, unsafe_allow_html=True)
    st.markdown("</div></div></div>", unsafe_allow_html=True)
