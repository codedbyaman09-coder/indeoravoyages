
"use client";

import { useEffect, useState } from "react";

export const HOME_THEME_SECTIONS = [
    { key: "hero", label: "Hero Section (Banner)" },
    { key: "welcome", label: "Welcome Section" },
    { key: "intro", label: "Introduction Section" },
    { key: "collection", label: "Collection Section" },
    { key: "destinations", label: "Destinations Section" },
    { key: "inspiration", label: "Inspiration Section" },
    { key: "editorial", label: "Editorial Section" },
    { key: "feeling", label: "Feeling Section" },
    { key: "notebook", label: "Notebook Section" },
    { key: "details", label: "Details Section" },
    { key: "founder", label: "Founder Section" },
    { key: "process", label: "Process Section" },
    { key: "reviews", label: "Reviews Section" },
    { key: "numbers", label: "Numbers Section" },
    { key: "contact", label: "Contact Section" },
    { key: "why", label: "Why Indeora Section" },
];

const DEFAULT_THEME = {
    backgroundColor: "",
    headingColor: "",
    textColor: "",
    eyebrowColor: "",
    buttonBackground: "",
    buttonColor: "",
    buttonBorderColor: "",
    fontFamily: "",
    headingFontFamily: "",
    headingFontSize: "",
    textFontSize: "",
    headingWeight: "",
    textAlignment: "",
    paddingTop: "",
    paddingBottom: "",
    paddingLeft: "",
    paddingRight: "",
    minHeight: "",
    imageRadius: "",
    imagePosition: "",
    imageFit: "",
    buttonRadius: "",
};

const COLOR_FIELDS = [
    ["backgroundColor", "Background Color"],
    ["headingColor", "Heading Color"],
    ["textColor", "Paragraph Color"],
    ["eyebrowColor", "Eyebrow Color"],
    ["buttonBackground", "Button Background"],
    ["buttonColor", "Button Text Color"],
    ["buttonBorderColor", "Button Border Color"],
];

const TRIP_COLOR_FIELDS = [
    ["trip1TitleColor", "Trip 1 Title Color"],
    ["trip1ImageLabelColor", "Trip 1 Image Label Color"],
    ["trip1SmallTextColor", "Trip 1 Small Text Color"],
    ["trip1ItineraryColor", "Trip 1 Itinerary Color"],

    ["trip2TitleColor", "Trip 2 Title Color"],
    ["trip2ImageLabelColor", "Trip 2 Image Label Color"],
    ["trip2SmallTextColor", "Trip 2 Small Text Color"],
    ["trip2ItineraryColor", "Trip 2 Itinerary Color"],

    ["trip3TitleColor", "Trip 3 Title Color"],
    ["trip3ImageLabelColor", "Trip 3 Image Label Color"],
    ["trip3SmallTextColor", "Trip 3 Small Text Color"],
    ["trip3ItineraryColor", "Trip 3 Itinerary Color"],
];

const DEST_COLOR_FIELDS = [
    ["dest1TitleColor", "Dest 1 Title Color"],
    ["dest1SubtitleColor", "Dest 1 Subtitle Color"],
    ["dest1SmallTextColor", "Dest 1 Small Text Color"],

    ["dest2TitleColor", "Dest 2 Title Color"],
    ["dest2SubtitleColor", "Dest 2 Subtitle Color"],
    ["dest2SmallTextColor", "Dest 2 Small Text Color"],
];

const FONT_OPTIONS = [
    { value: "", label: "Existing Design" },
    { value: "inherit", label: "Inherit" },
    { value: "'Playfair Display', serif", label: "Playfair Display" },
    { value: "'DM Sans', sans-serif", label: "DM Sans" },
    { value: "Arial, sans-serif", label: "Arial" },
    { value: "Georgia, serif", label: "Georgia" },
    {
        value: "'Times New Roman', serif",
        label: "Times New Roman",
    },
    {
        value: "'Cormorant Garamond', serif",
        label: "Cormorant Garamond",
    },
    {
        value: "'Manrope', sans-serif",
        label: "Manrope",
    },
    {
        value: "'Montserrat', sans-serif",
        label: "Montserrat",
    },
];

const SELECT_FIELDS = [
    {
        key: "fontFamily",
        label: "Body Font Family",
        options: FONT_OPTIONS,
    },
    {
        key: "headingFontFamily",
        label: "Heading Font Family",
        options: FONT_OPTIONS,
    },
    {
        key: "headingWeight",
        label: "Heading Font Weight",
        options: [
            { value: "", label: "Existing Design" },
            { value: "400", label: "400 - Regular" },
            { value: "500", label: "500 - Medium" },
            { value: "600", label: "600 - Semibold" },
            { value: "700", label: "700 - Bold" },
            { value: "800", label: "800 - Extra Bold" },
        ],
    },
    {
        key: "textAlignment",
        label: "Text Alignment",
        options: [
            { value: "", label: "Existing Design" },
            { value: "left", label: "Left" },
            { value: "center", label: "Center" },
            { value: "right", label: "Right" },
        ],
    },
    {
        key: "imageFit",
        label: "Image Object Fit",
        options: [
            { value: "", label: "Existing Design" },
            { value: "cover", label: "Cover" },
            { value: "contain", label: "Contain" },
            { value: "fill", label: "Fill" },
        ],
    },
    {
        key: "imagePosition",
        label: "Image Position",
        options: [
            { value: "", label: "Existing Design" },
            { value: "center", label: "Center" },
            { value: "top", label: "Top" },
            { value: "bottom", label: "Bottom" },
            { value: "left", label: "Left" },
            { value: "right", label: "Right" },
        ],
    },
];

const NUMBER_FIELDS = [
    ["headingFontSize", "Heading Font Size (px)"],
    ["textFontSize", "Paragraph Font Size (px)"],
    ["paddingTop", "Padding Top (px)"],
    ["paddingBottom", "Padding Bottom (px)"],
    ["paddingLeft", "Padding Left (px)"],
    ["paddingRight", "Padding Right (px)"],
    ["minHeight", "Minimum Height (px)"],
    ["imageRadius", "Image Border Radius (px)"],
    ["buttonRadius", "Button Border Radius (px)"],
];

const TRIP_NUMBER_FIELDS = [
    ["trip1TitleFontSize", "Trip 1 Title Font Size (px)"],
    ["trip1ImageLabelFontSize", "Trip 1 Image Label Font Size (px)"],
    ["trip1SmallTextFontSize", "Trip 1 Small Text Font Size (px)"],
    ["trip1ItineraryFontSize", "Trip 1 Itinerary Font Size (px)"],
    ["trip1ImageHeight", "Trip 1 Image Height (px)"],

    ["trip2TitleFontSize", "Trip 2 Title Font Size (px)"],
    ["trip2ImageLabelFontSize", "Trip 2 Image Label Font Size (px)"],
    ["trip2SmallTextFontSize", "Trip 2 Small Text Font Size (px)"],
    ["trip2ItineraryFontSize", "Trip 2 Itinerary Font Size (px)"],
    ["trip2ImageHeight", "Trip 2 Image Height (px)"],

    ["trip3TitleFontSize", "Trip 3 Title Font Size (px)"],
    ["trip3ImageLabelFontSize", "Trip 3 Image Label Font Size (px)"],
    ["trip3SmallTextFontSize", "Trip 3 Small Text Font Size (px)"],
    ["trip3ItineraryFontSize", "Trip 3 Itinerary Font Size (px)"],
    ["trip3ImageHeight", "Trip 3 Image Height (px)"],
];

const DEST_NUMBER_FIELDS = [
    ["dest1TitleFontSize", "Dest 1 Title Font Size (px)"],
    ["dest1SubtitleFontSize", "Dest 1 Subtitle Font Size (px)"],
    ["dest1SmallTextFontSize", "Dest 1 Small Text Font Size (px)"],
    ["dest1ImageHeight", "Dest 1 Image Height (px)"],

    ["dest2TitleFontSize", "Dest 2 Title Font Size (px)"],
    ["dest2SubtitleFontSize", "Dest 2 Subtitle Font Size (px)"],
    ["dest2SmallTextFontSize", "Dest 2 Small Text Font Size (px)"],
    ["dest2ImageHeight", "Dest 2 Image Height (px)"],
];

const INSP_COLOR_FIELDS = [
    ["inspEyebrowColor", "Eyebrow Color"],
    ["inspTitle1Color", "Title 1 Color"],
    ["inspTitle2Color", "Title 2 (Italic) Color"],
    ["inspDescColor", "Description Color"],
    ["inspBtnTextColor", "Button Text Color"],
    ["inspBtnBgColor", "Button Background Color"],
    ["inspSubtitleColor", "Image Subtitle Color"],
];

const INSP_NUMBER_FIELDS = [
    ["inspEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["inspTitle1FontSize", "Title 1 Font Size (px)"],
    ["inspTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["inspDescFontSize", "Description Font Size (px)"],
    ["inspBtnFontSize", "Button Text Font Size (px)"],
    ["inspSubtitleFontSize", "Image Subtitle Font Size (px)"],
    ["inspImageHeight", "Image Height (px)"],
];

const EDIT_COLOR_FIELDS = [
    ["edit1TitleColor", "Row 1 Title Color"],
    ["edit1DescColor", "Row 1 Description Color"],
    ["edit1LinkColor", "Row 1 Link Color"],

    ["edit2TitleColor", "Row 2 Title Color"],
    ["edit2DescColor", "Row 2 Description Color"],
    ["edit2LinkColor", "Row 2 Link Color"],
];

const EDIT_NUMBER_FIELDS = [
    ["edit1TitleFontSize", "Row 1 Title Font Size (px)"],
    ["edit1DescFontSize", "Row 1 Description Font Size (px)"],
    ["edit1LinkFontSize", "Row 1 Link Font Size (px)"],
    ["edit1ImageHeight", "Row 1 Image Height (px)"],

    ["edit2TitleFontSize", "Row 2 Title Font Size (px)"],
    ["edit2DescFontSize", "Row 2 Description Font Size (px)"],
    ["edit2LinkFontSize", "Row 2 Link Font Size (px)"],
    ["edit2ImageHeight", "Row 2 Image Height (px)"],
];

const FEEL_COLOR_FIELDS = [
    ["feelEyebrowColor", "Eyebrow Color"],
    ["feelTitle1Color", "Title 1 Color"],
    ["feelTitle2Color", "Title 2 (Italic) Color"],
    ["feelDescColor", "Description Color"],

    ["feelItem1TitleColor", "Feeling Item 1 Title Color"],
    ["feelItem1DescColor", "Feeling Item 1 Description Color"],
    ["feelItem1TagColor", "Feeling Item 1 Tag (Bold Text) Color"],

    ["feelItem2TitleColor", "Feeling Item 2 Title Color"],
    ["feelItem2DescColor", "Feeling Item 2 Description Color"],
    ["feelItem2TagColor", "Feeling Item 2 Tag (Bold Text) Color"],

    ["feelItem3TitleColor", "Feeling Item 3 Title Color"],
    ["feelItem3DescColor", "Feeling Item 3 Description Color"],
    ["feelItem3TagColor", "Feeling Item 3 Tag (Bold Text) Color"],

    ["feelItem4TitleColor", "Feeling Item 4 Title Color"],
    ["feelItem4DescColor", "Feeling Item 4 Description Color"],
    ["feelItem4TagColor", "Feeling Item 4 Tag (Bold Text) Color"],
];

const FEEL_NUMBER_FIELDS = [
    ["feelEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["feelTitle1FontSize", "Title 1 Font Size (px)"],
    ["feelTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["feelDescFontSize", "Description Font Size (px)"],

    ["feelItem1TitleFontSize", "Feeling Item 1 Title Font Size (px)"],
    ["feelItem1DescFontSize", "Feeling Item 1 Description Font Size (px)"],
    ["feelItem1TagFontSize", "Feeling Item 1 Tag (Bold Text) Font Size (px)"],

    ["feelItem2TitleFontSize", "Feeling Item 2 Title Font Size (px)"],
    ["feelItem2DescFontSize", "Feeling Item 2 Description Font Size (px)"],
    ["feelItem2TagFontSize", "Feeling Item 2 Tag (Bold Text) Font Size (px)"],

    ["feelItem3TitleFontSize", "Feeling Item 3 Title Font Size (px)"],
    ["feelItem3DescFontSize", "Feeling Item 3 Description Font Size (px)"],
    ["feelItem3TagFontSize", "Feeling Item 3 Tag (Bold Text) Font Size (px)"],

    ["feelItem4TitleFontSize", "Feeling Item 4 Title Font Size (px)"],
    ["feelItem4DescFontSize", "Feeling Item 4 Description Font Size (px)"],
    ["feelItem4TagFontSize", "Feeling Item 4 Tag (Bold Text) Font Size (px)"],
];

const NOTE_COLOR_FIELDS = [
    ["noteEyebrowColor", "Eyebrow Color"],
    ["noteTitle1Color", "Title 1 Color"],
    ["noteTitle2Color", "Title 2 (Italic) Color"],
    ["noteDescColor", "Description Color"],

    ["noteItem1TagColor", "Notebook Link 1 Tag (Eyebrow) Color"],
    ["noteItem1TitleColor", "Notebook Link 1 Title Color"],
    ["noteItem1DescColor", "Notebook Link 1 Description Color"],
    ["noteItem1LinkColor", "Notebook Link 1 Link Text Color"],

    ["noteItem2TagColor", "Notebook Link 2 Tag (Eyebrow) Color"],
    ["noteItem2TitleColor", "Notebook Link 2 Title Color"],
    ["noteItem2DescColor", "Notebook Link 2 Description Color"],
    ["noteItem2LinkColor", "Notebook Link 2 Link Text Color"],

    ["noteItem3TagColor", "Notebook Link 3 Tag (Eyebrow) Color"],
    ["noteItem3TitleColor", "Notebook Link 3 Title Color"],
    ["noteItem3DescColor", "Notebook Link 3 Description Color"],
    ["noteItem3LinkColor", "Notebook Link 3 Link Text Color"],
];

const NOTE_NUMBER_FIELDS = [
    ["noteEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["noteTitle1FontSize", "Title 1 Font Size (px)"],
    ["noteTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["noteDescFontSize", "Description Font Size (px)"],

    ["noteItem1TagFontSize", "Notebook Link 1 Tag (Eyebrow) Font Size (px)"],
    ["noteItem1TitleFontSize", "Notebook Link 1 Title Font Size (px)"],
    ["noteItem1DescFontSize", "Notebook Link 1 Description Font Size (px)"],
    ["noteItem1LinkFontSize", "Notebook Link 1 Link Text Font Size (px)"],

    ["noteItem2TagFontSize", "Notebook Link 2 Tag (Eyebrow) Font Size (px)"],
    ["noteItem2TitleFontSize", "Notebook Link 2 Title Font Size (px)"],
    ["noteItem2DescFontSize", "Notebook Link 2 Description Font Size (px)"],
    ["noteItem2LinkFontSize", "Notebook Link 2 Link Text Font Size (px)"],

    ["noteItem3TagFontSize", "Notebook Link 3 Tag (Eyebrow) Font Size (px)"],
    ["noteItem3TitleFontSize", "Notebook Link 3 Title Font Size (px)"],
    ["noteItem3DescFontSize", "Notebook Link 3 Description Font Size (px)"],
    ["noteItem3LinkFontSize", "Notebook Link 3 Link Text Font Size (px)"],
];

const DETAILS_COLOR_FIELDS = [
    ["detailsEyebrowColor", "Eyebrow Color"],
    ["detailsTitleColor", "Title Color"],
    ["detailsDescColor", "Description Color"],
    ["detailsCtaColor", "CTA Link Color"],

    ["detailsItem1TitleColor", "Detail Card 1 Title Color"],
    ["detailsItem1DescColor", "Detail Card 1 Description Color"],

    ["detailsItem2TitleColor", "Detail Card 2 Title Color"],
    ["detailsItem2DescColor", "Detail Card 2 Description Color"],

    ["detailsItem3TitleColor", "Detail Card 3 Title Color"],
    ["detailsItem3DescColor", "Detail Card 3 Description Color"],
];

const DETAILS_NUMBER_FIELDS = [
    ["detailsEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["detailsTitleFontSize", "Title Font Size (px)"],
    ["detailsDescFontSize", "Description Font Size (px)"],
    ["detailsCtaFontSize", "CTA Link Font Size (px)"],

    ["detailsItem1TitleFontSize", "Detail Card 1 Title Font Size (px)"],
    ["detailsItem1DescFontSize", "Detail Card 1 Description Font Size (px)"],
    ["detailsItem1ImageHeight", "Detail Card 1 Image Height (px)"],

    ["detailsItem2TitleFontSize", "Detail Card 2 Title Font Size (px)"],
    ["detailsItem2DescFontSize", "Detail Card 2 Description Font Size (px)"],
    ["detailsItem2ImageHeight", "Detail Card 2 Image Height (px)"],

    ["detailsItem3TitleFontSize", "Detail Card 3 Title Font Size (px)"],
    ["detailsItem3DescFontSize", "Detail Card 3 Description Font Size (px)"],
    ["detailsItem3ImageHeight", "Detail Card 3 Image Height (px)"],
];

const FOUNDER_COLOR_FIELDS = [
    ["foundEyebrowColor", "Eyebrow Color"],
    ["foundTitle1Color", "Title 1 Color"],
    ["foundTitle2Color", "Title 2 (Italic) Color"],
    ["foundDescColor", "Description Color"],
    ["foundNameColor", "Founder Name Color"],
    ["foundRoleColor", "Founder Role Color"],
    ["foundCtaColor", "CTA Link Color"],
];

const FOUNDER_NUMBER_FIELDS = [
    ["foundEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["foundTitle1FontSize", "Title 1 Font Size (px)"],
    ["foundTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["foundDescFontSize", "Description Font Size (px)"],
    ["foundNameFontSize", "Founder Name Font Size (px)"],
    ["foundRoleFontSize", "Founder Role Font Size (px)"],
    ["foundCtaFontSize", "CTA Link Font Size (px)"],
    ["foundImageHeight", "Image Height (px)"],
];

const PROCESS_COLOR_FIELDS = [
    ["processEyebrowColor", "Eyebrow Color"],
    ["processTitle1Color", "Title 1 Color"],
    ["processTitle2Color", "Title 2 (Italic) Color"],
    ["processCtaColor", "CTA Link Color"],

    ["processItem1NumColor", "Process 1 Number Color"],
    ["processItem1TitleColor", "Process 1 Title Color"],
    ["processItem1DescColor", "Process 1 Description Color"],

    ["processItem2NumColor", "Process 2 Number Color"],
    ["processItem2TitleColor", "Process 2 Title Color"],
    ["processItem2DescColor", "Process 2 Description Color"],

    ["processItem3NumColor", "Process 3 Number Color"],
    ["processItem3TitleColor", "Process 3 Title Color"],
    ["processItem3DescColor", "Process 3 Description Color"],
];

const PROCESS_NUMBER_FIELDS = [
    ["processEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["processTitle1FontSize", "Title 1 Font Size (px)"],
    ["processTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["processCtaFontSize", "CTA Link Font Size (px)"],

    ["processItem1NumFontSize", "Process 1 Number Font Size (px)"],
    ["processItem1TitleFontSize", "Process 1 Title Font Size (px)"],
    ["processItem1DescFontSize", "Process 1 Description Font Size (px)"],

    ["processItem2NumFontSize", "Process 2 Number Font Size (px)"],
    ["processItem2TitleFontSize", "Process 2 Title Font Size (px)"],
    ["processItem2DescFontSize", "Process 2 Description Font Size (px)"],

    ["processItem3NumFontSize", "Process 3 Number Font Size (px)"],
    ["processItem3NumFontSize", "Process 3 Number Font Size (px)"],
    ["processItem3TitleFontSize", "Process 3 Title Font Size (px)"],
    ["processItem3DescFontSize", "Process 3 Description Font Size (px)"],
];

const REVIEWS_COLOR_FIELDS = [
    ["reviewsEyebrowColor", "Eyebrow Color"],
    ["reviewsTitle1Color", "Title 1 Color"],
    ["reviewsTitle2Color", "Title 2 (Italic) Color"],
    ["reviewsQuoteColor", "Review Text Color"],
    ["reviewsAuthorColor", "Review Author Color"],
    ["reviewsDetailColor", "Review Detail Color"],
    ["reviewsGoogleColor", "Google Text Color"],
    ["reviewsTrustpilotColor", "Trustpilot Text Color"],
];

const REVIEWS_NUMBER_FIELDS = [
    ["reviewsEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["reviewsTitle1FontSize", "Title 1 Font Size (px)"],
    ["reviewsTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["reviewsQuoteFontSize", "Review Text Font Size (px)"],
    ["reviewsAuthorFontSize", "Review Author Font Size (px)"],
    ["reviewsDetailFontSize", "Review Detail Font Size (px)"],
    ["reviewsGoogleFontSize", "Google Text Font Size (px)"],
    ["reviewsTrustpilotFontSize", "Trustpilot Text Font Size (px)"],
];

const NUMBERS_COLOR_FIELDS = [
    ["numbersEyebrowColor", "Eyebrow Color"],
    ["numbersItem1TitleColor", "Number 1 Title Color"],
    ["numbersItem1DescColor", "Number 1 Description Color"],
    ["numbersItem2TitleColor", "Number 2 Title Color"],
    ["numbersItem2DescColor", "Number 2 Description Color"],
    ["numbersItem3TitleColor", "Number 3 Title Color"],
    ["numbersItem3DescColor", "Number 3 Description Color"],
    ["numbersItem4TitleColor", "Number 4 Title Color"],
    ["numbersItem4DescColor", "Number 4 Description Color"],
];

const NUMBERS_NUMBER_FIELDS = [
    ["numbersEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["numbersItem1TitleFontSize", "Number 1 Title Font Size (px)"],
    ["numbersItem1DescFontSize", "Number 1 Description Font Size (px)"],
    ["numbersItem2TitleFontSize", "Number 2 Title Font Size (px)"],
    ["numbersItem2DescFontSize", "Number 2 Description Font Size (px)"],
    ["numbersItem3TitleFontSize", "Number 3 Title Font Size (px)"],
    ["numbersItem3DescFontSize", "Number 3 Description Font Size (px)"],
    ["numbersItem4TitleFontSize", "Number 4 Title Font Size (px)"],
    ["numbersItem4DescFontSize", "Number 4 Description Font Size (px)"],
];

const CONTACT_COLOR_FIELDS = [
    ["contactNoteBgColor", "Closing Note Background Color"],
    ["contactNoteBorderColor", "Closing Note Border Color"],
    ["contactGreetingColor", "Greeting Color"],
    ["contactBody1Color", "Body Line 1 Color"],
    ["contactBody2Color", "Body Line 2 Color"],
    ["contactBody3Color", "Body Line 3 Color"],
    ["contactSignoff1Color", "Signoff 1 Color"],
    ["contactSignoff2Color", "Signoff 2 (Author) Color"],
    ["contactTitle1Color", "Title 1 Color"],
    ["contactTitle2Color", "Title 2 (Italic) Color"],
    ["contactSubtitleColor", "Subtitle Color"],
    ["contactCtaColor", "CTA Text Color"],
    ["contactCtaBgColor", "CTA Background Color"],
];

const CONTACT_NUMBER_FIELDS = [
    ["contactGreetingFontSize", "Greeting Font Size (px)"],
    ["contactBody1FontSize", "Body Line 1 Font Size (px)"],
    ["contactBody2FontSize", "Body Line 2 Font Size (px)"],
    ["contactBody3FontSize", "Body Line 3 Font Size (px)"],
    ["contactSignoff1FontSize", "Signoff 1 Font Size (px)"],
    ["contactSignoff2FontSize", "Signoff 2 (Author) Font Size (px)"],
    ["contactTitle1FontSize", "Title 1 Font Size (px)"],
    ["contactTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["contactSubtitleFontSize", "Subtitle Font Size (px)"],
    ["contactCtaFontSize", "CTA Font Size (px)"],
];

const WHY_COLOR_FIELDS = [
    ["whyEyebrowColor", "Eyebrow Color"],
    ["whyTitle1Color", "Title 1 Color"],
    ["whyTitle2Color", "Title 2 (Italic) Color"],
    ["whyCtaColor", "CTA Text Color"],
    ["whyItem1TitleColor", "Item 1 Title Color"],
    ["whyItem1DescColor", "Item 1 Description Color"],
    ["whyItem2TitleColor", "Item 2 Title Color"],
    ["whyItem2DescColor", "Item 2 Description Color"],
    ["whyItem3TitleColor", "Item 3 Title Color"],
    ["whyItem3DescColor", "Item 3 Description Color"],
    ["whyItem4TitleColor", "Item 4 Title Color"],
    ["whyItem4DescColor", "Item 4 Description Color"],
];

const WHY_NUMBER_FIELDS = [
    ["whyEyebrowFontSize", "Eyebrow Font Size (px)"],
    ["whyTitle1FontSize", "Title 1 Font Size (px)"],
    ["whyTitle2FontSize", "Title 2 (Italic) Font Size (px)"],
    ["whyCtaFontSize", "CTA Font Size (px)"],
    ["whyItem1TitleFontSize", "Item 1 Title Font Size (px)"],
    ["whyItem1DescFontSize", "Item 1 Description Font Size (px)"],
    ["whyItem2TitleFontSize", "Item 2 Title Font Size (px)"],
    ["whyItem2DescFontSize", "Item 2 Description Font Size (px)"],
    ["whyItem3TitleFontSize", "Item 3 Title Font Size (px)"],
    ["whyItem3DescFontSize", "Item 3 Description Font Size (px)"],
    ["whyItem4TitleFontSize", "Item 4 Title Font Size (px)"],
    ["whyItem4DescFontSize", "Item 4 Description Font Size (px)"],
];

const defaultLightSection = {
    backgroundColor: "transparent",
    headingColor: "#193d38",
    textColor: "#535a56",
    eyebrowColor: "#a87d47",
    buttonBackground: "transparent",
    buttonColor: "#193d38",
    buttonBorderColor: "#dcd8ce",
    fontFamily: "'DM Sans', sans-serif",
    headingFontFamily: "'Playfair Display', serif",
    headingFontSize: "42",
    textFontSize: "16",
    headingWeight: "400",
    textAlignment: "left",
    paddingTop: "60",
    paddingBottom: "60",
    paddingLeft: "7",
    paddingRight: "7",
    minHeight: "0",
    imageRadius: "0",
    imagePosition: "center",
    imageFit: "cover",
    buttonRadius: "0",
};

const defaultDarkSection = {
    ...defaultLightSection,
    backgroundColor: "#193d38",
    headingColor: "#f8f5ea",
    textColor: "#d2ded7",
    eyebrowColor: "#d1b087",
    buttonColor: "#f8f5ea",
};

const SECTION_DEFAULTS = {
    hero: {
        backgroundColor: "transparent",
        headingColor: "#ffffff",
        textColor: "#ffffff",
        eyebrowColor: "#ffffff",
        buttonBackground: "transparent",
        buttonColor: "#ffffff",
        buttonBorderColor: "#ffffff",
        fontFamily: "'DM Sans', sans-serif",
        headingFontFamily: "'Playfair Display', serif",
        headingFontSize: "64",
        textFontSize: "18",
        headingWeight: "400",
        textAlignment: "left",
        paddingTop: "0",
        paddingBottom: "0",
        paddingLeft: "0",
        paddingRight: "0",
        minHeight: "550",
        imageRadius: "0",
        imagePosition: "center",
        imageFit: "cover",
        buttonRadius: "0",
    },
    welcome: {
        ...defaultLightSection,
        paddingTop: "0",
        paddingBottom: "65",
        headingFontSize: "17",
        textFontSize: "14",
        imageFit: "contain",
    },
    intro: {
        ...defaultLightSection,
        textAlignment: "center",
        paddingTop: "65",
        paddingBottom: "36",
        headingFontSize: "43",
        textFontSize: "16",
    },
    collection: {
        ...defaultLightSection,
        backgroundColor: "#f9f7f2",
        headingFontSize: "52",
        textFontSize: "16",
        trip1TitleFontSize: "32",
        trip1ImageLabelFontSize: "9",
        trip1SmallTextFontSize: "10",
        trip1ItineraryFontSize: "14",
        trip1ImageHeight: "365",
        trip1TitleColor: "#193d38",
        trip1ImageLabelColor: "#193d38",
        trip1SmallTextColor: "#a87d47",
        trip1ItineraryColor: "#535a56",

        trip2TitleFontSize: "32",
        trip2ImageLabelFontSize: "9",
        trip2SmallTextFontSize: "10",
        trip2ItineraryFontSize: "14",
        trip2ImageHeight: "365",
        trip2TitleColor: "#193d38",
        trip2ImageLabelColor: "#193d38",
        trip2SmallTextColor: "#a87d47",
        trip2ItineraryColor: "#535a56",

        trip3TitleFontSize: "32",
        trip3ImageLabelFontSize: "9",
        trip3SmallTextFontSize: "10",
        trip3ItineraryFontSize: "14",
        trip3ImageHeight: "365",
        trip3TitleColor: "#193d38",
        trip3ImageLabelColor: "#193d38",
        trip3SmallTextColor: "#a87d47",
        trip3ItineraryColor: "#535a56",
    },
    destinations: {
        ...defaultLightSection,
        backgroundColor: "#eceee7",
        headingFontSize: "40",
        textFontSize: "16",
        dest1TitleFontSize: "28",
        dest1SubtitleFontSize: "14",
        dest1SmallTextFontSize: "10",
        dest1ImageHeight: "3024",
        dest1TitleColor: "#ffffff",
        dest1SubtitleColor: "#ffffff",
        dest1SmallTextColor: "#ffffff",

        dest2TitleFontSize: "28",
        dest2SubtitleFontSize: "14",
        dest2SmallTextFontSize: "10",
        dest2ImageHeight: "2688",
        dest2TitleColor: "#ffffff",
        dest2SubtitleColor: "#ffffff",
        dest2SmallTextColor: "#ffffff",
    },
    inspiration: {
        ...defaultLightSection,
        backgroundColor: "#efeee5",
        headingFontSize: "62",
        textFontSize: "18",
        inspEyebrowColor: "#a87d47",
        inspEyebrowFontSize: "10",
        inspTitle1Color: "#193d38",
        inspTitle1FontSize: "62",
        inspTitle2Color: "#193d38",
        inspTitle2FontSize: "62",
        inspDescColor: "#535a56",
        inspDescFontSize: "18",
        inspBtnTextColor: "#ffffff",
        inspBtnBgColor: "#a87d47",
        inspBtnFontSize: "10",
        inspSubtitleColor: "#193d38",
        inspSubtitleFontSize: "20",
        inspImageHeight: "470",
    },
    editorial: {
        ...defaultLightSection,
        backgroundColor: "transparent",
        edit1TitleColor: "#193d38",
        edit1TitleFontSize: "42",
        edit1DescColor: "#615d56",
        edit1DescFontSize: "19",
        edit1LinkColor: "#99533f",
        edit1LinkFontSize: "11",
        edit1ImageHeight: "540",

        edit2TitleColor: "#193d38",
        edit2TitleFontSize: "42",
        edit2DescColor: "#615d56",
        edit2DescFontSize: "19",
        edit2LinkColor: "#99533f",
        edit2LinkFontSize: "11",
        edit2ImageHeight: "570",
    },
    feeling: {
        ...defaultDarkSection,
        backgroundColor: "#193d38",
        feelEyebrowColor: "#d1b087",
        feelEyebrowFontSize: "11",
        feelTitle1Color: "#f8f5ea",
        feelTitle1FontSize: "58",
        feelTitle2Color: "#f8f5ea",
        feelTitle2FontSize: "58",
        feelDescColor: "#d2ded7",
        feelDescFontSize: "18",
        feelItem1TitleColor: "#f8f5ea",
        feelItem1TitleFontSize: "35",
        feelItem1DescColor: "#d2ded7",
        feelItem1DescFontSize: "13",
        feelItem1TagColor: "#e0c7a1",
        feelItem1TagFontSize: "9",

        feelItem2TitleColor: "#f8f5ea",
        feelItem2TitleFontSize: "35",
        feelItem2DescColor: "#d2ded7",
        feelItem2DescFontSize: "13",
        feelItem2TagColor: "#e0c7a1",
        feelItem2TagFontSize: "9",

        feelItem3TitleColor: "#f8f5ea",
        feelItem3TitleFontSize: "35",
        feelItem3DescColor: "#d2ded7",
        feelItem3DescFontSize: "13",
        feelItem3TagColor: "#e0c7a1",
        feelItem3TagFontSize: "9",

        feelItem4TitleColor: "#f8f5ea",
        feelItem4TitleFontSize: "35",
        feelItem4DescColor: "#d2ded7",
        feelItem4DescFontSize: "13",
        feelItem4TagColor: "#e0c7a1",
        feelItem4TagFontSize: "9",
    },
    notebook: {
        ...defaultLightSection,
        backgroundColor: "transparent",
        noteEyebrowColor: "#a87d47",
        noteEyebrowFontSize: "11",
        noteTitle1Color: "#193d38",
        noteTitle1FontSize: "42",
        noteTitle2Color: "#193d38",
        noteTitle2FontSize: "42",
        noteDescColor: "#535a56",
        noteDescFontSize: "16",

        noteItem1TagColor: "#a87d47",
        noteItem1TagFontSize: "10",
        noteItem1TitleColor: "#193d38",
        noteItem1TitleFontSize: "21",
        noteItem1DescColor: "#535a56",
        noteItem1DescFontSize: "14",
        noteItem1LinkColor: "#193d38",
        noteItem1LinkFontSize: "10",

        noteItem2TagColor: "#a87d47",
        noteItem2TagFontSize: "10",
        noteItem2TitleColor: "#193d38",
        noteItem2TitleFontSize: "21",
        noteItem2DescColor: "#535a56",
        noteItem2DescFontSize: "14",
        noteItem2LinkColor: "#193d38",
        noteItem2LinkFontSize: "10",

        noteItem3TagColor: "#a87d47",
        noteItem3TagFontSize: "10",
        noteItem3TitleColor: "#193d38",
        noteItem3TitleFontSize: "21",
        noteItem3DescColor: "#535a56",
        noteItem3DescFontSize: "14",
        noteItem3LinkColor: "#193d38",
        noteItem3LinkFontSize: "10",
    },
    details: {
        ...defaultLightSection,
        backgroundColor: "transparent",
        detailsEyebrowColor: "#a05b40",
        detailsEyebrowFontSize: "10",
        detailsTitleColor: "#193d38",
        detailsTitleFontSize: "48",
        detailsDescColor: "#535a56",
        detailsDescFontSize: "23",
        detailsCtaColor: "#99533f",
        detailsCtaFontSize: "11",

        detailsItem1TitleColor: "#193d38",
        detailsItem1TitleFontSize: "19",
        detailsItem1DescColor: "#535a56",
        detailsItem1DescFontSize: "17",
        detailsItem1ImageHeight: "414",

        detailsItem2TitleColor: "#193d38",
        detailsItem2TitleFontSize: "19",
        detailsItem2DescColor: "#535a56",
        detailsItem2DescFontSize: "17",
        detailsItem2ImageHeight: "3024",

        detailsItem3TitleColor: "#193d38",
        detailsItem3TitleFontSize: "19",
        detailsItem3DescColor: "#535a56",
        detailsItem3DescFontSize: "17",
        detailsItem3ImageHeight: "698",
    },
    founder: {
        ...defaultLightSection,
        backgroundColor: "#eceee7",
        foundEyebrowColor: "#1c3a32",
        foundEyebrowFontSize: "10",
        foundTitle1Color: "#1c3a32",
        foundTitle1FontSize: "75",
        foundTitle2Color: "#1c3a32",
        foundTitle2FontSize: "75",
        foundDescColor: "#1c3a32",
        foundDescFontSize: "21",
        foundNameColor: "#1c3a32",
        foundNameFontSize: "29",
        foundRoleColor: "#a87d47",
        foundRoleFontSize: "10",
        foundCtaColor: "#1c3a32",
        foundCtaFontSize: "13",
        foundImageHeight: "1280",
    },
    process: {
        ...defaultLightSection,
        backgroundColor: "transparent",
        processEyebrowColor: "#a87d47",
        processEyebrowFontSize: "10",
        processTitle1Color: "#193d38",
        processTitle1FontSize: "60",
        processTitle2Color: "#193d38",
        processTitle2FontSize: "60",
        processCtaColor: "#193d38",
        processCtaFontSize: "13",

        processItem1NumColor: "#a87d47",
        processItem1NumFontSize: "11",
        processItem1TitleColor: "#193d38",
        processItem1TitleFontSize: "27",
        processItem1DescColor: "#535a56",
        processItem1DescFontSize: "14",

        processItem2NumColor: "#a87d47",
        processItem2NumFontSize: "11",
        processItem2TitleColor: "#193d38",
        processItem2TitleFontSize: "27",
        processItem2DescColor: "#535a56",
        processItem2DescFontSize: "14",

        processItem3NumColor: "#a87d47",
        processItem3NumFontSize: "11",
        processItem3TitleColor: "#193d38",
        processItem3TitleFontSize: "27",
        processItem3DescColor: "#535a56",
        processItem3DescFontSize: "14",
    },
    reviews: {
        ...defaultLightSection,
        backgroundColor: "transparent",
        reviewsEyebrowColor: "#a87d47",
        reviewsEyebrowFontSize: "10",
        reviewsTitle1Color: "#193d38",
        reviewsTitle1FontSize: "60",
        reviewsTitle2Color: "#193d38",
        reviewsTitle2FontSize: "60",
        reviewsQuoteColor: "#193d38",
        reviewsQuoteFontSize: "23",
        reviewsAuthorColor: "#a87d47",
        reviewsAuthorFontSize: "10",
        reviewsDetailColor: "#535a56",
        reviewsDetailFontSize: "14",
        reviewsGoogleColor: "#193d38",
        reviewsGoogleFontSize: "14",
        reviewsTrustpilotColor: "#193d38",
        reviewsTrustpilotFontSize: "14",
    },
    numbers: {
        ...defaultLightSection,
        backgroundColor: "transparent",
        numbersEyebrowColor: "#a36c59",
        numbersEyebrowFontSize: "10",
        numbersItem1TitleColor: "#193d38",
        numbersItem1TitleFontSize: "31",
        numbersItem1DescColor: "#193d38",
        numbersItem1DescFontSize: "14",
        numbersItem2TitleColor: "#193d38",
        numbersItem2TitleFontSize: "31",
        numbersItem2DescColor: "#193d38",
        numbersItem2DescFontSize: "14",
        numbersItem3TitleColor: "#193d38",
        numbersItem3TitleFontSize: "31",
        numbersItem3DescColor: "#193d38",
        numbersItem3DescFontSize: "14",
        numbersItem4TitleColor: "#193d38",
        numbersItem4TitleFontSize: "31",
        numbersItem4DescColor: "#193d38",
        numbersItem4DescFontSize: "14",
    },
    contact: {
        ...defaultLightSection,
        backgroundColor: "#e9ebe3",
        contactNoteBgColor: "#f2e8d6",
        contactNoteBorderColor: "#ddcbaa",

        contactGreetingColor: "#1c3a32",
        contactGreetingFontSize: "17",

        contactBody1Color: "#1c3a32",
        contactBody1FontSize: "17",
        contactBody2Color: "#1c3a32",
        contactBody2FontSize: "17",
        contactBody3Color: "#1c3a32",
        contactBody3FontSize: "17",

        contactSignoff1Color: "#1c3a32",
        contactSignoff1FontSize: "17",
        contactSignoff2Color: "#1c3a32",
        contactSignoff2FontSize: "17",

        contactTitle1Color: "#1c3a32",
        contactTitle1FontSize: "46",
        contactTitle2Color: "#1c3a32",
        contactTitle2FontSize: "46",
        contactSubtitleColor: "#1c3a32",
        contactSubtitleFontSize: "15",
        contactCtaColor: "#ffffff",
        contactCtaBgColor: "#aa793d",
        contactCtaFontSize: "12",
    },
    why: {
        ...defaultLightSection,
        backgroundColor: "transparent",
        whyEyebrowColor: "#1c3a32",
        whyEyebrowFontSize: "10",
        whyTitle1Color: "#1c3a32",
        whyTitle1FontSize: "42",
        whyTitle2Color: "#1c3a32",
        whyTitle2FontSize: "42",
        whyCtaColor: "#a87d47",
        whyCtaFontSize: "13",
        whyItem1TitleColor: "#1c3a32",
        whyItem1TitleFontSize: "21",
        whyItem1DescColor: "#1c3a32",
        whyItem1DescFontSize: "16",
        whyItem2TitleColor: "#1c3a32",
        whyItem2TitleFontSize: "21",
        whyItem2DescColor: "#1c3a32",
        whyItem2DescFontSize: "16",
        whyItem3TitleColor: "#1c3a32",
        whyItem3TitleFontSize: "21",
        whyItem3DescColor: "#1c3a32",
        whyItem3DescFontSize: "16",
        whyItem4TitleColor: "#1c3a32",
        whyItem4TitleFontSize: "21",
        whyItem4DescColor: "#1c3a32",
        whyItem4DescFontSize: "16",
    }
};

function ThemeField({ label, value, onChange, defaultValue = "" }) {
    const displayColor = value || defaultValue || "#ffffff";
    const isColorHex = /^#[0-9a-f]{6}$/i.test(displayColor);

    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>

            <div className="flex items-center gap-3">
                <input
                    type="color"
                    value={isColorHex ? displayColor : "#ffffff"}
                    onChange={(event) => onChange(event.target.value)}
                    className="h-10 w-12 cursor-pointer rounded border"
                />

                <input
                    type="text"
                    value={value || defaultValue || ""}
                    placeholder="Existing Design"
                    onChange={(event) => onChange(event.target.value)}
                    className="w-full rounded-lg border px-3 py-2 text-sm text-gray-900"
                />
            </div>
        </div>
    );
}

function SectionEditor({
    section,
    value,
    onChange,
    onSave,
    saving,
}) {
    const theme = {
        ...DEFAULT_THEME,
        ...value,
    };

    const sectionDefaults = SECTION_DEFAULTS[section.key] || {};

    const update = (key, newValue) => {
        onChange({
            ...theme,
            [key]: newValue,
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h4 className="mb-4 font-semibold text-gray-800">
                    Colors
                </h4>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "collection" && TRIP_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "destinations" && DEST_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "inspiration" && INSP_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "editorial" && EDIT_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "feeling" && FEEL_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "notebook" && NOTE_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "details" && DETAILS_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "founder" && FOUNDER_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "process" && PROCESS_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "reviews" && REVIEWS_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "numbers" && NUMBERS_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "contact" && CONTACT_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                    {section.key === "why" && WHY_COLOR_FIELDS.map(([key, label]) => (
                        <ThemeField
                            key={key}
                            label={label}
                            value={theme[key]}
                            defaultValue={sectionDefaults[key]}
                            onChange={(next) => update(key, next)}
                        />
                    ))}
                </div>
            </div>

            <div className="border-t pt-6">
                <h4 className="mb-4 font-semibold text-gray-800">
                    Typography & Image Settings
                </h4>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {SELECT_FIELDS.map((field) => (
                        <div key={field.key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {field.label}
                            </label>

                            <select
                                value={theme[field.key] || sectionDefaults[field.key] || ""}
                                onChange={(event) =>
                                    update(field.key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2"
                            >
                                {field.options.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-t pt-6">
                <h4 className="mb-4 font-semibold text-gray-800">
                    Spacing & Sizes
                </h4>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="2000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "collection" && TRIP_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="2000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "destinations" && DEST_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="2000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "inspiration" && INSP_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="2000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "editorial" && EDIT_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="2000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "feeling" && FEEL_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="2000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "notebook" && NOTE_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "details" && DETAILS_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "founder" && FOUNDER_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "process" && PROCESS_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "reviews" && REVIEWS_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "numbers" && NUMBERS_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "contact" && CONTACT_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                    {section.key === "why" && WHY_NUMBER_FIELDS.map(([key, label]) => (
                        <div key={key}>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                {label}
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="5000"
                                value={theme[key] !== undefined && theme[key] !== "" ? theme[key] : (sectionDefaults[key] || "")}
                                placeholder="Existing Design"
                                onChange={(event) =>
                                    update(key, event.target.value)
                                }
                                className="w-full rounded-lg border px-3 py-2 text-gray-900"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t pt-6">
                <button
                    type="button"
                    disabled={saving}
                    onClick={() => onSave(section.key)}
                    className="rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
                >
                    {saving ? "Saving..." : `Save ${section.label.replace(" (Banner)", "")}`}
                </button>

                <button
                    type="button"
                    disabled={saving}
                    onClick={() => onChange({ ...DEFAULT_THEME })}
                    className="rounded-lg border px-6 py-3 font-medium"
                >
                    {`Reset ${section.label.replace(" (Banner)", "")}`}
                </button>
            </div>
        </div>
    );
}

export default function HomeThemeManagement() {
    const [themes, setThemes] = useState({});
    const [activeSection, setActiveSection] = useState("hero");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        let mounted = true;

        async function loadTheme() {
            try {
                const response = await fetch(
                    "/api/admin/settings?key=home_theme",
                    { cache: "no-store" }
                );

                if (!response.ok) {
                    throw new Error("Unable to load theme");
                }

                const result = await response.json();

                if (result.success && result.data && mounted) {
                    const parsed =
                        typeof result.data === "string"
                            ? JSON.parse(result.data)
                            : result.data;

                    setThemes(parsed);
                }
            } catch (error) {
                console.error("Theme loading error:", error);

                if (mounted) {
                    setMessage("Unable to load theme settings.");
                }
            } finally {
                if (mounted) setLoading(false);
            }
        }

        loadTheme();

        return () => {
            mounted = false;
        };
    }, []);

    const updateTheme = (sectionKey, theme) => {
        setThemes((previous) => ({
            ...previous,
            [sectionKey]: theme,
        }));
    };

    const saveTheme = async (sectionKey) => {
        setSaving(true);
        setMessage("");

        try {
            const updatedThemes = {
                ...themes,
                [sectionKey]: {
                    ...DEFAULT_THEME,
                    ...themes[sectionKey],
                },
            };

            const response = await fetch("/api/admin/settings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    key: "home_theme",
                    value: JSON.stringify(updatedThemes),
                }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Save failed");
            }

            setThemes(updatedThemes);
            setMessage("Theme saved successfully.");
        } catch (error) {
            console.error("Theme saving error:", error);
            setMessage(error.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="p-6">Loading theme settings...</div>;
    }

    const currentSection = HOME_THEME_SECTIONS.find(
        (section) => section.key === activeSection
    );

    return (
        <div className="mb-8 w-full rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="mb-2 text-lg font-semibold text-gray-800">
                Complete Theme Management
            </h3>

            <p className="mb-6 text-sm text-gray-500">
                Customize each homepage section without changing
                the existing content.
            </p>

            <div className="mb-6 grid grid-cols-2 gap-2 md:grid-cols-4">
                {HOME_THEME_SECTIONS.map((section) => (
                    <button
                        key={section.key}
                        type="button"
                        onClick={() => {
                            setActiveSection(section.key);
                            setMessage("");
                        }}
                        className={`rounded-lg border px-3 py-3 text-left text-sm transition ${activeSection === section.key
                            ? "border-gray-900 bg-gray-900 text-white"
                            : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                            }`}
                    >
                        {section.label}
                    </button>
                ))}
            </div>

            <div className="rounded-lg border p-5">
                <h4 className="mb-6 text-base font-semibold">
                    {currentSection.label} Theme
                </h4>

                <SectionEditor
                    section={currentSection}
                    value={themes[activeSection]}
                    onChange={(next) =>
                        updateTheme(activeSection, next)
                    }
                    onSave={saveTheme}
                    saving={saving}
                />

                {message && (
                    <p
                        role="status"
                        className="mt-4 text-sm text-gray-700"
                    >
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}
