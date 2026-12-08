"use strict";
window.caseStudyRecords = [
    {
        "FieldName": "ID",
        "AnswerType": "ID",
        "DataType": "Numerical",
        "Definition": "Unique identifier, consistent with IDs across all data (network data, spatial data)",
        "Question": "Unique identifier, consistent with IDs across all data (network data, spatial data)"
    },
    {
        "FieldName": "OrgName",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Group Name",
        "Question": "Group name ---please spell out instead of using abbreviations"
    },
    {
        "FieldName": "OrgEmail",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Group/Main Contact Email",
        "Question": "Group/Main Contact Email"
    },
    {
        "FieldName": "OrgPhone",
        "AnswerType": "open-ended (format: xxx-xxx-xxxx)",
        "DataType": "Text",
        "Definition": "Group Phone Number",
        "Question": "Group Phone Number"
    },
    {
        "FieldName": "OrgWebSite",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Website (if available)",
        "Question": "Website (if available)"
    },
    {
        "FieldName": "ScialMedia",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Social Media Handle(s) (if available)",
        "Question": "Social Media Handle(s) (if available)"
    },
    {
        "FieldName": "OrgMa_Ad",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Group mailing address - Street",
        "Question": "Group mailing address - Street"
    },
    {
        "FieldName": "OrgMaCity",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Group mailing address - City/Town",
        "Question": "Group mailing address - City/Town"
    },
    {
        "FieldName": "OrgMa_Stat",
        "AnswerType": "categorical (two letter state codes)",
        "DataType": "Text",
        "Definition": "Group mailing address - State (capitalized & abbreviated)",
        "Question": "Group mailing address - State (capitalized & abbreviated)"
    },
    {
        "FieldName": "OrgMa_Zip",
        "AnswerType": "open-ended",
        "DataType": "Numerical",
        "Definition": "Group mailing address - Zip Code",
        "Question": "Group mailing address - Zip Code"
    },
    {
        "FieldName": "YrFnd_Num",
        "AnswerType": "open-ended (four digit year)",
        "DataType": "Numerical",
        "Definition": "Year Founded",
        "Question": "What year was your group founded?"
    },
    {
        "FieldName": "Mission",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Mission Statement",
        "Question": "Please describe the mission of your group. If you have a formal mission statement, please use that, otherwise use your own words to describe your group's goals:"
    },
    {
        "FieldName": "group_type",
        "AnswerType": "categorical",
        "DataType": "Text",
        "Definition": "Group designation",
        "Question": "What category best describes your group? Please choose the most appropriate response. - Selected Choice"
    },
    {
        "FieldName": "Advocate_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ADVOCATE and/or plan for the local environment. Examples - planning, organizing, direct action, fundraising",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Manage_Place_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "CARE FOR, MĀLAMA, MAINTAIN or MANAGE A PLACE in the local environment such as a ranch, school or community garden, cultural/historic site, street trees, empty lot, forest, cemetery, playground, park, roadway, fishpond, freshwater source, stream, shoreline, special ʻohana sites, trails, camping areas, etc.",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Manage_Species_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "CARE FOR or MĀLAMA SPECIFIC LIVING THINGS  including plants, animals, insects, birds, waters, stones, or minerals including ʻaumākua or kino lau.",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Conserve_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "CONSERVE or preserve the local environment. Examples - perpetuate cultural values and practices related to stewardship, hold a conservation easement, protect freshwater resources",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Educate_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "EDUCATE the public about the local environment. Examples - ʻĀina- based education, curriculum, research, science, training, mentoring, sharing moʻolelo wahi pana (histories of storied/pulsing places), mele (song), hula (dance), or oli (chant)",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Engage_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ENGAGE with the spirit of the land and/or ocean for health and well-being. Examples - through being present, meditating, praying",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Monitor_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "MONITOR the character and quality of the local environment or plant and animal life cycles and migration patterns. Examples - air or water quality, dumping, species monitoring, invasive species spread, rain or drought monitoring",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Participate_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "PARTICIPATE in, partner with groups, or support other environmental work",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Harvest_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "PLACE-BASED OR TRADITIONAL HUNTING, FISHING, GATHERING of resources for consumption and exchange in reciprocal relationship with ʻāina; monitoring the quality and character of the ʻāina and its resources in the process",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Respond_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "RESPOND to or protect against tsunami, hurricane, flood, and/or fire/drought",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Restore_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "RESTORE native habitats, native species, (remove invasive species, control ungulates), traditional and customary systems and/or structures. Examples - for ritual, agriculture, water, navigation, aquaculture, trails/travel",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Transform_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "TRANSFORM local environmental systems. Examples - changing the waste stream, transitioning toward sustainable/clean energy, promoting sustainable agriculture",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Other_all",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "OTHER (please specify)",
        "Question": "Does your group do any of the following in the Kona and/or Ko‘olaupoko districts?  Please select all that apply - Selected Choice"
    },
    {
        "FieldName": "Advocate_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ADVOCATE and/or plan for the local environment. Examples - planning, organizing, direct action, fundraising",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Manage_Place_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "CARE FOR, MĀLAMA, MAINTAIN or MANAGE A PLACE in the local environment such as a ranch, school or community garden, cultural/historic site, street trees, empty lot, forest, cemetery, playground, park, roadway, fishpond, freshwater source, stream, shoreline, special ʻohana sites, trails, camping areas, etc.",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Manage_Species_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "CARE FOR or MĀLAMA SPECIFIC LIVING THINGS  including plants, animals, insects, birds, waters, stones, or minerals including ʻaumākua or kino lau.",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Conserve_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "CONSERVE or preserve the local environment. Examples - perpetuate cultural values and practices related to stewardship, hold a conservation easement, protect freshwater resources",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Educate_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "EDUCATE the public about the local environment. Examples - ʻĀina- based education, curriculum, research, science, training, mentoring, sharing moʻolelo wahi pana (histories of storied/pulsing places), mele (song), hula (dance), or oli (chant)",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Engage_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ENGAGE with the spirit of the land and/or ocean for health and well-being. Examples - through being present, meditating, praying",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Monitor_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "MONITOR the character and quality of the local environment or plant and animal life cycles and migration patterns. Examples - air or water quality, dumping, species monitoring, invasive species spread, rain or drought monitoring",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Participate_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "PARTICIPATE in, partner with groups, or support other environmental work",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Harvest_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "PLACE-BASED OR TRADITIONAL HUNTING, FISHING, GATHERING of resources for consumption and exchange in reciprocal relationship with ʻāina; monitoring the quality and character of the ʻāina and its resources in the process",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Respond_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "RESPOND to or protect against tsunami, hurricane, flood, and/or fire/drought",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Restore_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "RESTORE native habitats, native species, (remove invasive species, control ungulates), traditional and customary systems and/or structures. Examples - for ritual, agriculture, water, navigation, aquaculture, trails/travel",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Transform_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "TRANSFORM local environmental systems. Examples - changing the waste stream, transitioning toward sustainable/clean energy, promoting sustainable agriculture",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "Other_top",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "OTHER (please specify)",
        "Question": "Drag and drop your group's top 3 most important stewardship activities."
    },
    {
        "FieldName": "District",
        "AnswerType": "categorical",
        "DataType": "text",
        "Definition": "District",
        "Question": "In which district(s) does your group work?"
    },
    {
        "FieldName": "beyond_study_area",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Works beyond study area",
        "Question": "Does your group also work in areas beyond the Kona and Koolaupoko Districts?"
    },
    {
        "FieldName": "Other_Oʻahu",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other areas on Oʻahu",
        "Question": "Please indicate where else your group works. Check all that apply."
    },
    {
        "FieldName": "Other_State",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other areas in the state",
        "Question": "Please indicate where else your group works. Check all that apply."
    },
    {
        "FieldName": "Statewide",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Statewide",
        "Question": "Please indicate where else your group works. Check all that apply."
    },
    {
        "FieldName": "Nationally",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Nationally",
        "Question": "Please indicate where else your group works. Check all that apply."
    },
    {
        "FieldName": "Other_Pacific",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other areas in the Pacific region",
        "Question": "Please indicate where else your group works. Check all that apply."
    },
    {
        "FieldName": "Internationally",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Internationally",
        "Question": "Please indicate where else your group works. Check all that apply."
    },
    {
        "FieldName": "PS_all_CaveH20",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ana wai/Cavewater",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Boathbr",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Awa/Canoe landing/Boat harbor",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Shrline",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Kahakai/Beach/Shoreline",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Stream",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Kahawai/Stream/River",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Nrshr",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Kai kohala/Kaui Kuaʻau/Nearshore marine/Reef",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Fishing",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Koʻa/Fishing grounds",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Fshpond",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Loko iʻa/Fish ponds",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Wetland",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Muliwai/Estuary/Freshwater wetland",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Spring",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Pūnāwai/Freshwater spring/Reservoir",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_AnchPnd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Wai ʻōpae/Anchialine ponds",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Grnways",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ala hele/Bike, Hiking, or Beach access trail",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Ballfld",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Athletic field",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Bird",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Bird sanctuary",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_PubGrdn",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Botanical garden/Arboretum",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Crtyard",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Building courtyard",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_ComGath",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Community gathering space",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Hunting",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Designated hunting areas",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_DogPark",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Dog park",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Farm",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Farm",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_GrnBldg",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Green buildings",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_PubBldg",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Grounds of public building other than school",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_LoiKalo",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Loʻi kalo/Irrigated taro terrace",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_CommGrd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Māla/Community garden",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Park",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Pāka/Park/Beach park/Recreation area",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_PlayFld",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Playground",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_PROW",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Public right of way",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Ranch",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ranch",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_ResBldg",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Residential building grounds",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_GrnRoof",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Rooftop",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Schlyrd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "School yard/outdoor classroom",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_StrTree",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Street tree",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Forest",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ululāʻau/Forest/Woodland",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_VacLot",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Vacant land/vacant lot",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_WldPres",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Wildlife preserve",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_Sacred",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural/sacred sites",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_EnrgySys",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Energy system",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_FdSys",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Food system",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_StrmWtr",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Stormwater management system",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_all_WsteSys",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Waste system",
        "Question": "In the last year, what kinds of sites has your group’s stewardship work focused on?  [combined, all site types]"
    },
    {
        "FieldName": "PS_top_CaveH20",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ana wai/Cavewater",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Boathbr",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Awa/Canoe landing/Boat harbor",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Shrline",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Kahakai/Beach/Shoreline",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Stream",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Kahawai/Stream/River",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Nrshr",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Kai kohala/Kaui Kuaʻau/Nearshore marine/Reef",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Fishing",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Koʻa/Fishing grounds",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Fshpond",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Loko iʻa/Fish ponds",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Wetland",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Muliwai/Estuary/Freshwater wetland",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Spring",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Pūnāwai/Freshwater spring/Reservoir",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_AnchPnd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Wai ʻōpae/Anchialine ponds",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Grnways",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ala hele/Bike, Hiking, or Beach access trail",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Ballfld",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Athletic field",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Bird",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Bird sanctuary",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_PubGrdn",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Botanical garden/Arboretum",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Crtyard",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Building courtyard",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_ComGath",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Community gathering space",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Hunting",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Designated hunting areas",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_DogPark",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Dog park",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Farm",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Farm",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_GrnBldg",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Green buildings",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_PubBldg",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Grounds of public building other than school",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_LoiKalo",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Loʻi kalo/Irrigated taro terrace",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_CommGrd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Māla/Community garden",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Park",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Pāka/Park/Beach park/Recreation area",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_PlayFld",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Playground",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_PROW",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Public right of way",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Ranch",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ranch",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_ResBldg",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Residential building grounds",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_GrnRoof",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Rooftop",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Schlyrd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "School yard/outdoor classroom",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_StrTree",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Street tree",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Forest",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ululāʻau/Forest/Woodland",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_VacLot",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Vacant land/vacant lot",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_WldPres",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Wildlife preserve",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_Sacred",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural/sacred sites",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_EnrgySys",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Energy system",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_FdSys",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Food system",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_StrmWtr",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Stormwater management system",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PS_top_WsteSys",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Waste system",
        "Question": "Based on the site types you just selected, drag and drop your group's top 3 most important site types for stewardship"
    },
    {
        "FieldName": "PO_County",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "City/County government",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "PO_dk",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "I don't know",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "PO_Ind",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Individual",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "PO_NGO",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Nonprofit",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "PO_Other",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "PO_Private",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Private landowner",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "PO_State",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "State government",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "PO_PrivPub",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "We work across public and private lands",
        "Question": "Who owns the majority of the properties where your group worked within the past year? Please choose one. - Selected Choice"
    },
    {
        "FieldName": "OF_all_ʻāinaEd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ʻĀina-based learning",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_ArchRes",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Archival, moʻolelo (histories), and language research",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Arts",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Artistic or creative expressions and practices",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_CChange",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Climate change adaptation",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_CommImp",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Community improvement and capacity building",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Crime",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Crime, criminal justice",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_ClturEx",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural exchanges",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_ClturKn",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural/place-based knowledge, values, and practices",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Drought",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Drought management/fire control",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_EconDev",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Economic development",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Educ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Education",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_ER",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Emergency management and disaster response",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Employ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Employment, job related",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_EngyEff",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Energy efficiency",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Environ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Environment (including conservation)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_EnvJus",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Environmental justice",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Faith",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Religious-based activities (with a church, temple, mosque, etc.)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_FoodKai",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Food-kai/ocean related (including lawaiʻa pono/fishing/aquaculture)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_FoodAin",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Food - ʻāina/land related (including farming, etc.)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_UngCont",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Feral goat and pig control",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Housing",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Housing and shelter",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_HumServ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Human services (including day care, family services)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_ForgnAff",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "International, foreign affairs, and national security",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Invaspp",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Invasive species control",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_RestAin",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Native species restoration - ʻāina/land related",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_RestKai",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Native species restoration - kai/ocean related",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_PwrGen",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Power/electricity generation",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_GrantPR",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Private grantmaking foundation",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_LeglSrv",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Provide Legal services (including civil rights, Native Hawaiʻian rights)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_PubHlth",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Public health (including mental health, crisis intervention, health care)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_ROD",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Rapid ʻŌhiʻa Death",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Ranch",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ranching",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_SprtRec",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Recreation and sports (including birding and fishing)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_RandD",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Research in science and/or technology",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Senior",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Seniors/Kūpuna",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Subs",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Subsistence rights and land rights (including hunting, fishing, gathering)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Tourism",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Tourism",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Pollute",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Toxics/pollution (including runoff/brown water/sedimentation)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Transpo",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Transportation",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_TRM",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Traditional resource management (including hunting, fishing, gathering)",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Youth",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Youth",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_all_Other",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other",
        "Question": "What does your group work on in addition to stewardship activities?  Please choose all that apply. - Selected Choice"
    },
    {
        "FieldName": "OF_top_ʻāinaEd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ʻĀina-based learning",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_ArchRes",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Archival, moʻolelo (histories), and language research",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Arts",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Artistic or creative expressions and practices",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_CChange",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Climate change adaptation",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_CommImp",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Community improvement and capacity building",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Crime",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Crime, criminal justice",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_ClturEx",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural exchanges",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_ClturKn",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural/place-based knowledge, values, and practices",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Drought",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Drought management/fire control",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_EconDev",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Economic development",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Educ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Education",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_ER",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Emergency management and disaster response",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Employ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Employment, job related",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_EngyEff",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Energy efficiency",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Environ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Environment (including conservation)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_EnvJus",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Environmental justice",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Faith",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Religious-based activities (with a church, temple, mosque, etc.)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_FoodKai",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Food-kai/ocean related (including lawaiʻa pono/fishing/aquaculture)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_FoodAin",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Food - ʻāina/land related (including farming, etc.)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_UngCont",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Feral goat and pig control",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Housing",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Housing and shelter",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_HumServ",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Human services (including day care, family services)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_ForgnAff",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "International, foreign affairs, and national security",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Invaspp",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Invasive species control",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_RestAin",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Native species restoration - ʻāina/land related",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_RestKai",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Native species restoration - kai/ocean related",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_PwrGen",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Power/electricity generation",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_GrantPR",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Private grantmaking foundation",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_LeglSrv",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Provide Legal services (including civil rights, Native Hawaiʻian rights)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_PubHlth",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Public health (including mental health, crisis intervention, health care)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_ROD",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Rapid ʻŌhiʻa Death",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Ranch",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Ranching",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_SprtRec",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Recreation and sports (including birding and fishing)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_RandD",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Research in science and/or technology",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Senior",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Seniors/Kūpuna",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Subs",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Subsistence rights and land rights (including hunting, fishing, gathering)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Tourism",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Tourism",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Pollute",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Toxics/pollution (including runoff/brown water/sedimentation)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Transpo",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Transportation",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_TRM",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Traditional resource management (including hunting, fishing, gathering)",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Youth",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Youth",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "OF_top_Other",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other",
        "Question": "Based on the activities you just selected, drag and drop your group's top 3 most important activities."
    },
    {
        "FieldName": "Serv_AinEd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ʻĀina-based learning",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Build",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Buildings/Facilities",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Comp",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Community organizing",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Cult",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural consulting and trainings",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Data",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Data/information",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Ed",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Educational curricula/trainings",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Grnts",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Funding",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Labor",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Labor (including volunteers/students/interns)",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Legal",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Legal resources",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Equip",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Materials/equipment for planting",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Reso",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Natural-Cultural resources (including spring water, ‘ōlena, pa‘akai, etc.)",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_PR",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Public relations/marketing/communications",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_SrvEd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Service learning",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Tech",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Technical assistance",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_MtgFac",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Meeting Facilitation",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Serv_Other",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "PctSt",
        "AnswerType": "categorical",
        "DataType": "Numerical",
        "Definition": "Percent efforts focused on stewardship",
        "Question": "Considering all of the programs, activities, and services your group works on, what percentage of your group's effort has been focused on stewardship during the past year?\nWe define stewardship as conserving, managing, caring for, monitoring, advocating for, and educating the public about local environments."
    },
    {
        "FieldName": "FTStaff",
        "AnswerType": "open-ended",
        "DataType": "Numerical",
        "Definition": "Full-time staff",
        "Question": "How many staff, members, and volunteers does your group have? - Full-time staff"
    },
    {
        "FieldName": "PartTime",
        "AnswerType": "open-ended",
        "DataType": "Numerical",
        "Definition": "Part-time staff",
        "Question": "How many staff, members, and volunteers does your group have? - Part-time staff"
    },
    {
        "FieldName": "Members",
        "AnswerType": "open-ended",
        "DataType": "Numerical",
        "Definition": "Members",
        "Question": "How many staff, members, and volunteers does your group have? - Members"
    },
    {
        "FieldName": "Volunteers",
        "AnswerType": "open-ended",
        "DataType": "Numerical",
        "Definition": "Volunteers",
        "Question": "How many staff, members, and volunteers does your group have? - Regular volunteers"
    },
    {
        "FieldName": "OccVolHrs",
        "AnswerType": "open-ended",
        "DataType": "Numerical",
        "Definition": "Estimated volunteer hours per year",
        "Question": "Please estimate the total number of volunteer hours contributed per year. - Hours: - Text"
    },
    {
        "FieldName": "Track",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Track metrics",
        "Question": "Does your group track metrics about your activities? (Examples - number of trees planted, schools visited, acres conserved, volunteers/events; level of program satisfaction; history of genealogical ties)"
    },
    {
        "FieldName": "Metrics",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Metrics tracked",
        "Question": "Please list metrics that your group tracks:"
    },
    {
        "FieldName": "Goals",
        "AnswerType": "open-ended",
        "DataType": "Text",
        "Definition": "Goals",
        "Question": "What does your group want to achieve specifically from its stewardship activities?"
    },
    {
        "FieldName": "Infl_CommPart",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Community participation",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Community participation"
    },
    {
        "FieldName": "Infl_Leaders",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Cultivation of young leaders",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Cultivation of young leaders"
    },
    {
        "FieldName": "Infl_Trust",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Trust among neighbors",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Trust among neighbors"
    },
    {
        "FieldName": "Infl_Policy",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Influence on policy & programs",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Influence on policy & programs"
    },
    {
        "FieldName": "Infl_ProtectMakai",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Protection of makai or ocean-based resources",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Protection of makai or ocean-based resources"
    },
    {
        "FieldName": "Infl_ProtectMauka",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Protection of mauka or land-based resources",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Protection of mauka or land-based resources"
    },
    {
        "FieldName": "Infl_Sustain",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Sustainability (Example - food, waste, and energy systems)",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Sustainability (Example - food, waste, and energy systems)"
    },
    {
        "FieldName": "Infl_CommHealth",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Community health and well-being",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Community health and well-being"
    },
    {
        "FieldName": "Infl_FamTies",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Intergenerational family ties",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Intergenerational family ties"
    },
    {
        "FieldName": "Infl_CultValues",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on Sharing of cultural values and knowledge",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - Sharing of cultural values and knowledge"
    },
    {
        "FieldName": "Infl_Place",
        "AnswerType": "categorical (High, Somewhat, Slight, Not at all, Not sure)",
        "DataType": "text",
        "Definition": "Influence on People's connection to place",
        "Question": "Please indicate, to the best of your ability, your group's level of impact on maintaining or improving the following outcomes in the communities in which you work. - People's connection to place"
    },
    {
        "FieldName": "Shr_Blog",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Blog",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_City",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Community meetings",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_NtlCnf",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Conferences",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Dir",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Direct mailing/Newsletters",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Door",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Door-to-door outreach",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_MailBs",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "E-mail blasting",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Flyer",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Flyers",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_List",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Listserv",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Local",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Local media",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Natl",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "National media",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Radio",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Radio",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Social",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Social media (Example -Facebook, Twitter)",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_TV",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "TV",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Web",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Website",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_WrdMth",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Word of mouth",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_No",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "N/A, we don’t share information",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "Shr_Ot",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other",
        "Question": "How does your group share information with the public? Please select all that apply. - Selected Choice"
    },
    {
        "FieldName": "budget",
        "AnswerType": "categorical (budget, no budget, no response)",
        "DataType": "Text",
        "Definition": "Presence or absence of budget",
        "Question": "What is your group's estimated annual budget for the current year? We will summarize this information with all groups budgets and we will not share your specific budget publicly."
    },
    {
        "FieldName": "Fund_Govt",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Government",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Government"
    },
    {
        "FieldName": "Fnd_Found",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Foundations",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Foundations"
    },
    {
        "FieldName": "Fnd_Endow",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Endowments",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Endowments"
    },
    {
        "FieldName": "Fnd_Corp",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Corporate giving/sponsorship",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Corporate giving/sponsorship"
    },
    {
        "FieldName": "Fnd_Donat",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Individual giving",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Individual giving"
    },
    {
        "FieldName": "Fnd_Memb",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Memberships",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Memberships"
    },
    {
        "FieldName": "Fnd_Fees",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Fee for service",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Fee for service"
    },
    {
        "FieldName": "Fund_Othr",
        "AnswerType": "open ended",
        "DataType": "Numerical",
        "Definition": "% Other",
        "Question": "Approximately what percentage of your budget comes from the following funding sources for the current year?- Other"
    },
    {
        "FieldName": "Res_AinEd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "ʻĀina-based learning",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Build",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Buildings/Facilities",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Comp",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Community organizing",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Cult",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Cultural consulting and trainings",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Data",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Data/information",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Ed",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Educational curricula/trainings",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Grnts",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Funding",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Labor",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Labor (including volunteers/students/interns)",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Legal",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Legal resources",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Equip",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Materials/equipment for planting",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Reso",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Natural-Cultural resources (including spring water, ‘ōlena, pa‘akai, etc.)",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_PR",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Public relations/marketing/communications",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_SrvEd",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Service learning",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Tech",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Technical assistance",
        "Question": "What types of services does your group provide?  Please select all that apply."
    },
    {
        "FieldName": "Res_Other",
        "AnswerType": "0= no, 1 = yes",
        "DataType": "Numerical",
        "Definition": "Other",
        "Question": "What types of services does your group provide?  Please select all that apply."
    }
];
