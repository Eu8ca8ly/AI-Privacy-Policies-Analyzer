# AI Privacy Policy Analyzer

> **A Large Language Model (LLM)-based automated privacy policy analysis tool that extracts, analyzes, and generates user-friendly privacy policy interpretation reports.**


> Corresponding Research Paper: *[Exploring How Well General Language Models Understand Software Privacy Policies]* 

## Overview

Privacy policies are typically lengthy and complex, making it difficult for users to understand potential privacy risks. This project, based on academic research, explores the application potential of large language models in privacy policy interpretation, aiming to reduce user comprehension costs and enhance privacy protection awareness.

## Experimental Features

### Implemented & Validated
**System Architecture**
- Full-stack deployment validating cloud hosting feasibility
- REST API design for LLM service integration
- Modular architecture enabling LLM comparison studies

**User Interaction Framework**
- Four-step policy analysis workflow
- Personalized risk assessment based on user preferences
- Visual risk reporting interface

### Research Components Developed
**LLM Integration Modules**
- `app.py`: Chatgpt AI interface (local testing)
- Mock data generator: Controlled experimental outputs
- API design pattern for multiple LLM providers

**Analysis Pipeline**
1. **Information Extraction**: Structured data from policy text
2. **Risk Prediction**: Service, legal, and usage dimension analysis  
3. **Report Generation**: User-friendly format conversion

### Reference Implementation
Based on methodology from: *[Exploring How Well General Language Models Understand Software Privacy Policies]* 
- TikTok, Amazon, Line policy analysis examples
- Multi-dimensional risk assessment framework
- Quantitative evaluation metrics (recall, precision)

## Project Structure
AI-Privacy-Policies-Analyzer/
├── backend/ # Flask Backend API
│ ├── app.py # Main application
│ ├── config.py # Configuration
│ ├── requirements.txt # Python dependencies
│ ├── cache/ # Cached policy analysis
│ └── policies/ # Sample privacy policies
├── frontend/ # React Frontend
└── LICENSE # MIT License

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Experimental Platform Access
- **Web Interface**: https://set-prpotool-1.netlify.app/
- **API Service**: https://lessprivacy-policy-backendgreater-production.up.railway.app



