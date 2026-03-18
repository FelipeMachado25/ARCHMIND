# ARCHMIND - Streamlit Version

This is the Python/Streamlit version of ARCHMIND, designed to be run on **Streamlit Share** or locally.

## How to run on Streamlit Share

1.  Push this repository to GitHub.
2.  Go to [Streamlit Cloud](https://share.streamlit.io/).
3.  Connect your GitHub repo.
4.  In the "Secrets" section of your Streamlit app settings, add your Gemini API key:
    ```toml
    GEMINI_API_KEY = "your_api_key_here"
    ```
5.  Deploy!

## Local Development

1.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
2.  Create a `.env` file with your API key:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```
3.  Run the app:
    ```bash
    streamlit run app.py
    ```

## Features
- **Architectural Reasoning**: Uses Gemini 3.1 Pro to analyze briefs.
- **Technical Dashboard**: Custom CSS for a professional architectural aesthetic.
- **EU Normative Support**: Analyzes compliance with CTE/Eurocodes.
