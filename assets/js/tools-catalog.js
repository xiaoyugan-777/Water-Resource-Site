"use strict";
const toolCatalog = [
    {
        "name": "Aloha+ Challenge Dashboard",
        "group": "Evaluate & share",
        "description": "Explore statewide sustainability indicators and their progress over time.",
        "owner": "Hawaiʻi Green Growth",
        "status": "Live",
        "url": "https://alohachallenge.hawaii.gov/",
        "question": "How does Hawaiʻi track sustainability goals?",
        "howTo": "Open a goal and compare its statewide indicator with the outcome your project tracks.",
        "floodRelevance": "Use statewide indicators as context for local flood projects.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": "All islands",
        "screenshot": null
    },
    {
        "name": "Ala Wai Watershed GSI Prioritization",
        "group": "Plan",
        "description": "Ranks locations for green stormwater infrastructure in the Ala Wai watershed.",
        "owner": "Hawaiʻi Green Growth, 3Rwater, Mērak Labs",
        "status": "Confirm public link",
        "question": "Where could green stormwater infrastructure go?",
        "howTo": "Read the related case study for an overview of how priority parcels were identified.",
        "floodRelevance": "Site rankings help identify where stormwater projects could reduce runoff.",
        "goodToKnow": "The public link to the prioritization resource still needs confirmation.",
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": "Oʻahu",
        "screenshot": null,
        "url": null,
        "reportUrl": "https://www.meraklabs.co/Ala-Wai-Case-Study.pdf"
    },
    {
        "name": "Bank Erosion Hazard Index (BEHI) protocol",
        "group": "Monitor",
        "description": "Assess how susceptible a stream bank is to erosion over time.",
        "owner": "Oleson/Tsang team",
        "status": "Coming soon",
        "question": "Is my stream bank eroding?",
        "howTo": "Choose a bank segment and compare observations from repeat visits to the same location.",
        "floodRelevance": "Bank erosion is one change communities can track after high flows.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "url": null
    },
    {
        "name": "Climate in Your Community",
        "group": "Climate & risk",
        "description": "Explore climate hazards alongside social vulnerability maps for Oʻahu.",
        "owner": "City and County of Honolulu Office of Climate Change, Sustainability and Resiliency",
        "status": "Live",
        "url": "https://www.resilientoahu.org/climate-in-your-community",
        "question": "Which Oʻahu neighborhoods face the greatest risks?",
        "howTo": "Open Web Explorer Map, locate your neighborhood, then compare it with the Social Vulnerability Maps.",
        "floodRelevance": "Together the maps show where flood exposure overlaps with limited resources for recovery.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": "Oʻahu",
        "screenshot": null,
        "previousName": "Climate Resilience Oʻahu data and maps"
    },
    {
        "name": "Evaluate · InEvalTool",
        "group": "Evaluate & share",
        "description": "Plan an evaluation from climate risks through reporting results.",
        "owner": "Oleson Lab / CIROH",
        "status": "Live",
        "url": "./evaluate.html#evaluation-steps",
        "question": "How can I evaluate our project?",
        "howTo": "Open the evaluation steps and enter the climate risk your project aims to address.",
        "floodRelevance": "Choose indicators that track the flood impacts your project aims to reduce.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null
    },
    {
        "name": "FEMA Flood Map Service Center",
        "group": "Flooding now",
        "description": "Look up mapped flood hazards by address.",
        "owner": "FEMA",
        "status": "Live",
        "url": "https://msc.fema.gov/portal/search",
        "question": "Is my home in a mapped flood zone?",
        "howTo": "Search for your address, then open the effective flood map for that location.",
        "floodRelevance": null,
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "previousName": "FEMA National Flood Hazard Layer Viewer"
    },
    {
        "name": "Handover Notes: Ecological Monitoring for Nature-Based Solutions Flood Risk Reduction Project",
        "group": "Monitor",
        "description": "Find site handover notes, ecological monitoring methods, and next steps for three Oʻahu projects.",
        "owner": "Quin",
        "status": "Coming soon",
        "question": "Which monitoring methods and next steps are documented for my project site?",
        "howTo": "Find your site under Ongoing Projects, then consult Monitoring Protocols for the relevant method.",
        "floodRelevance": null,
        "goodToKnow": "The consolidated monitoring manual and standardized field data sheets are listed as planned documents.",
        "audience": [
            "Researchers",
            "Community groups"
        ],
        "islands": "Oʻahu",
        "screenshot": null,
        "url": null
    },
    {
        "name": "Hawaiʻi Climate Data Portal",
        "group": "Climate & risk",
        "description": "Explore rainfall and temperature maps, climate reports, and records of extreme events.",
        "owner": "University of Hawaiʻi at Mānoa",
        "status": "Live",
        "url": "https://www.hawaii.edu/climate-data-portal/",
        "question": "What is normal rainfall for my area?",
        "howTo": "Open Access Data and select rainfall.",
        "floodRelevance": "Rainfall maps give context for planning how much runoff a restoration site may receive.",
        "goodToKnow": "Some areas have no nearby station.",
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": "All islands",
        "screenshot": null
    },
    {
        "name": "Hawaiʻi Mesonet",
        "group": "Flooding now",
        "description": "View recent rainfall and weather observations from monitoring stations.",
        "owner": "University of Hawaiʻi at Mānoa",
        "status": "Live",
        "url": "https://www.hawaii.edu/climate-data-portal/hawaii-mesonet/",
        "question": "How much rain fell near me?",
        "howTo": "Select a nearby station and choose 24H Rainfall.",
        "floodRelevance": null,
        "goodToKnow": "Check the station location and observation time before comparing rainfall totals.",
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null
    },
    {
        "name": "Line-point intercept vegetation survey",
        "group": "Monitor",
        "description": "Track changes in vegetation and ground cover using repeated surveys.",
        "owner": "Oleson/Tsang team",
        "status": "Coming soon",
        "question": "Is plant or ground cover changing?",
        "howTo": "Record ground cover along one survey line, then revisit that line to compare observations.",
        "floodRelevance": "Ground cover helps explain how exposed soil is to erosion during heavy rain.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "url": null
    },
    {
        "name": "Mālama Implementation Tool",
        "group": "Plan",
        "description": "Compare project plans and assess feasibility for a specific place.",
        "owner": "Hawaiʻi Green Growth Local2030 Hub, ʻĀina Aloha Economic Futures, and Stantec",
        "status": "Live",
        "url": "https://alohachallenge.hawaii.gov/documents/hawaiihub::ma%C2%84lama-implementation-tool",
        "question": "Is our project plan feasible?",
        "howTo": "Choose two project alternatives and compare how each meets the same assessment criteria.",
        "floodRelevance": "Flood projects need funding and long-term maintenance to remain effective.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null
    },
    {
        "name": "MRMS Operational Product Viewer",
        "group": "Flooding now",
        "description": "View radar estimates of accumulated rainfall.",
        "owner": "NOAA",
        "status": "Live",
        "url": "https://mrms.nssl.noaa.gov/qvs/product_viewer/",
        "question": "How much rain fell across my area?",
        "howTo": "Select Hawaiʻi, choose a precipitation accumulation product, and check its time window.",
        "floodRelevance": null,
        "goodToKnow": "Radar rainfall values are estimates for an area.",
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "previousName": "NOAA MRMS radar rainfall"
    },
    {
        "name": "National Water Prediction Service",
        "group": "Flooding now",
        "description": "Explore streamflow forecasts and potential flooding.",
        "owner": "NOAA",
        "status": "Live",
        "url": "https://water.noaa.gov/",
        "question": "Could my stream flood in the next 48 hours?",
        "howTo": "Find a nearby forecast point and check whether its forecast covers the next 48 hours.",
        "floodRelevance": null,
        "goodToKnow": "Compare forecasts with USGS observations and check official NWS warnings.",
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "previousName": "NOAA National Water Prediction Service"
    },
    {
        "name": "NbS Assistant",
        "group": "Evaluate & share",
        "description": "Ask questions about using the NbS toolkit.",
        "owner": "Oleson Lab",
        "status": "Prototype",
        "url": "./tool.html",
        "question": "Where can I get help using the toolkit?",
        "howTo": "Enter a question that names your site and the planning or evaluation task you need help with.",
        "floodRelevance": "Use it to find resources for planning or evaluating a flood project.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null
    },
    {
        "name": "National Weather Service Honolulu",
        "group": "Flooding now",
        "description": "Check official local forecasts, flood watches, and warnings.",
        "owner": "NOAA National Weather Service",
        "status": "Live",
        "url": "https://www.weather.gov/hfo/",
        "question": "Is there a flood watch or warning for my county?",
        "howTo": "Open an active flood alert and read the affected locations and expiration time.",
        "floodRelevance": null,
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "previousName": "NWS Honolulu"
    },
    {
        "name": "Pacific Island Plant Restoration (PIPR) Database",
        "group": "Plan",
        "description": "Find wetland and riparian plants suited to site conditions and restoration goals.",
        "owner": "Hawaiʻi Conservation Alliance and USDA Natural Resources Conservation Service (development partners)",
        "status": "Live",
        "question": "Which plants suit my stream bank?",
        "howTo": "Open the plant key and select site characteristics to narrow the list of candidate species.",
        "floodRelevance": "Plant selection helps communities plan stream-bank restoration.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "url": "https://keys.lucidcentral.org/keys/v3/PIPRD/"
    },
    {
        "name": "Plant Species Selection for Stream Restoration",
        "group": "Plan",
        "description": "Compare riparian plants and their functions in stream restoration.",
        "owner": "Quinn (project draft)",
        "status": "Coming soon",
        "question": "Which native plants could I use for stream restoration?",
        "howTo": "When the guide is available, look up species suited to your stream bank and planting goal.",
        "floodRelevance": "Stream-bank planting can help protect exposed soil during high flows.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "url": null
    },
    {
        "name": "Soil Infiltration Manual for Loʻi Kalo",
        "group": "Monitor",
        "description": "Measure soil infiltration to inform loʻi planning.",
        "owner": "YinPhan Tsang",
        "status": "Coming soon",
        "question": "Is water soaking into my loʻi soil?",
        "howTo": "When the manual is available, follow its field procedure at the locations you want to compare.",
        "floodRelevance": "Infiltration affects how much rainfall stays on site.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "url": null
    },
    {
        "name": "Stream flow monitoring (FlowTracker2)",
        "group": "Monitor",
        "description": "Measure flow repeatedly at fixed points along a stream.",
        "owner": "Tsang Lab",
        "status": null,
        "url": null,
        "question": "Has streamflow changed since our project started?",
        "howTo": "Contact Tsang Lab about FlowTracker2 monitoring.",
        "floodRelevance": "Repeated flow measurements help document how a stream responds to rainfall.",
        "goodToKnow": "Contact Tsang Lab to ask about equipment availability and field support.",
        "audience": [
            "Community groups",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "contactUrl": "https://www.wrrc.hawaii.edu/person/dr-yinphan-tsang/"
    },
    {
        "name": "Web Soil Survey",
        "group": "Plan",
        "description": "Look up soil types, drainage, and runoff characteristics for a parcel.",
        "owner": "USDA Natural Resources Conservation Service",
        "status": "Live",
        "url": "https://websoilsurvey.nrcs.usda.gov/app/",
        "question": "How does my soil drain?",
        "howTo": "Draw your Area of Interest, open Soil Map, and inspect the mapped soil units.",
        "floodRelevance": "Drainage characteristics help assess where stormwater can soak into soil.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "previousName": "USDA Web Soil Survey"
    },
    {
        "name": "National Water Dashboard",
        "group": "Flooding now",
        "description": "Check current and historical stream levels and flows.",
        "owner": "U.S. Geological Survey",
        "status": "Live",
        "url": "https://dashboard.waterdata.usgs.gov/",
        "question": "How high is my stream?",
        "howTo": "Zoom to your stream, select a monitoring station, and open its water-level graph.",
        "floodRelevance": null,
        "goodToKnow": "Real-time readings are provisional. Check the timestamp on the station graph.",
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "previousName": "USGS National Water Dashboard"
    },
    {
        "name": "Water budget model",
        "group": "Plan",
        "description": "Estimate water needs for loʻi, firebreaks, and farm plots.",
        "owner": "Oleson/Tsang team",
        "status": "In development",
        "question": "How much water does my loʻi or farm need?",
        "howTo": "Identify the plot and land use you want to model, then list the water inputs and uses you need to compare.",
        "floodRelevance": "Water budgets help put storm rainfall in the context of a site’s water needs.",
        "goodToKnow": null,
        "audience": [
            "Community groups",
            "Agencies",
            "Researchers"
        ],
        "islands": null,
        "screenshot": null,
        "url": null
    }
];
