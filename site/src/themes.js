editor.themes = {
    default: {
        "artimus-background-1": "#e2e2ff",
        "artimus-background-2": "#d0d0ff",
        "artimus-background-3": "#bbbbff",

        "artimus-button-normal": "#e2e2ff",
        "artimus-button-hover": "#c2c2ff",
        "artimus-button-click": "#438eff",
        "artimus-button-selected": "#aaaaff",

        "artimus-text": "#29053a",
        "artimus-icon": "#29053a",

        "artimus-selection-outline": "#438eff",

        "artimus-grid-1": "#bbbbff",
        "artimus-grid-2": "#7878a4",

        "artimus-eraser-outline": "#438eff",
        "artimus-eraser-inline": "#d0d0ff",
    },
    
    dark: {
        "artimus-background-1": "#414149",
        "artimus-background-2": "#26262c",
        "artimus-background-3": "#151518",

        "artimus-button-normal": "#454551",
        "artimus-button-hover": "#8989a0",
        "artimus-button-click": "#438eff",
        "artimus-button-selected": "#333362",

        "artimus-text": "#72aad3",
        "artimus-icon": "#72aad3",

        "artimus-selection-outline": "#438eff",

        "artimus-grid-1": "#3c3c5a",
        "artimus-grid-2": "#2a2a45",

        "artimus-eraser-outline": "#438eff",
        "artimus-eraser-inline": "#d0d0ff",
    },
    
    sola: {
        "artimus-background-1": "#f5d7b0",
        "artimus-background-2": "#eecca0",
        "artimus-background-3": "#e5c191",

        "artimus-button-normal": "#f5d7b0",
        "artimus-button-hover": "#eea87a",
        "artimus-button-click": "#e98158",
        "artimus-button-selected": "#ecbd9e",

        "artimus-text": "#46140e",
        "artimus-icon": "#46140e",

        "artimus-selection-outline": "#e75541",

        "artimus-grid-1": "#f1b397",
        "artimus-grid-2": "#f1a07b",

        "artimus-eraser-outline": "#e75541",
        "artimus-eraser-inline": "#f5e2ca",
    },
    
    luna: {
        "artimus-background-1": "#9c9cb4",
        "artimus-background-2": "#7c7ca7",
        "artimus-background-3": "#66669e",

        "artimus-button-normal": "#9c9cb4",
        "artimus-button-hover": "#a28bc7",
        "artimus-button-click": "#c88de1",
        "artimus-button-selected": "#b68bc7",

        "artimus-text": "#1e2030",
        "artimus-icon": "#1e2030",

        "artimus-selection-outline": "#cd43ff",

        "artimus-grid-1": "#cdbed4",
        "artimus-grid-2": "#b29cbd",

        "artimus-eraser-outline": "#cd43ff",
        "artimus-eraser-inline": "#ebc4ff",
    },
    
    marino: {
        "artimus-background-1": "#252532",
        "artimus-background-2": "#151522",
        "artimus-background-3": "#050512",

        "artimus-button-normal": "#252532",
        "artimus-button-hover": "#0e4261",
        "artimus-button-click": "#8dd0e1",
        "artimus-button-selected": "#1b4466",

        "artimus-text": "#72b7d3",
        "artimus-icon": "#72b7d3",

        "artimus-selection-outline": "#72b7d3",

        "artimus-grid-1": "#484e5f",
        "artimus-grid-2": "#383f53",

        "artimus-eraser-outline": "#72b7d3",
        "artimus-eraser-inline": "#d0d0ff",
    },
    
    eclipse: {
        "artimus-background-1": "#151518",
        "artimus-background-2": "#1d1d28",
        "artimus-background-3": "#3c3c5c",

        "artimus-button-normal": "#151518",
        "artimus-button-hover": "#352550",
        "artimus-button-click": "#c88de1",
        "artimus-button-selected": "#473362",

        "artimus-text": "#cf72d3",
        "artimus-icon": "#cf72d3",

        "artimus-selection-outline": "#cd43ff",

        "artimus-grid-1": "#191936",
        "artimus-grid-2": "#111125",

        "artimus-eraser-outline": "#cd43ff",
        "artimus-eraser-inline": "#ebc4ff",
    }
}

editor.customCSSEl = document.getElementById("customCSSElement");

//Custom theme code
//I found a really nice BG color at 221, 184, 245.
editor.useCustomTheme = () => {
    if (editor.settings.customCSS) editor.customCSSEl.innerHTML = editor.settings.customCSSCode;
    else editor.customCSSEl.innerHTML = "";

    if (editor.settings.theme != "custom") return;

    //Convert modifiable colours to Heuphoria Colors
    const backgroundColor = Color.hex(editor.settings.customBackground)
    const buttonColor = Color.hex((editor.settings.buttonsUseBackground) ? editor.settings.customBackground : backgroundColor.hex);
    const accentColor = Color.hex(editor.settings.customAccent);

    //Background
    const bgHSV = artimus.HexToHSV(editor.settings.customBackground);
    let sMove = (bgHSV.s < 0.5) ? 0.05 : -0.05; 
    let vMove = (bgHSV.v < 0.5) ? 0.05 : -0.05;

    //Set background colours, and calculate colour
    document.body.style.setProperty("--artimus-background-1", backgroundColor.hex);

    //Increment by V and S moves to create BG 2 and 3
    backgroundColor.s += sMove; backgroundColor.v += vMove;
    document.body.style.setProperty("--artimus-background-2", backgroundColor.hex);

    backgroundColor.s += sMove; backgroundColor.v += vMove;
    document.body.style.setProperty("--artimus-background-3", backgroundColor.hex);

    //Set the grid colours and refresh pattern
    document.body.style.setProperty("--artimus-grid-1", editor.settings.customGrid1);
    document.body.style.setProperty("--artimus-grid-2", editor.settings.customGrid2);
    if (editor.workspace) editor.workspace.refreshGridPattern();

    //Text and icons
    document.body.style.setProperty("--artimus-text", editor.settings.customText);
    if (editor.settings.iconsUseText) document.body.style.setProperty("--artimus-icon", editor.settings.customText);
    else document.body.style.setProperty("--artimus-icon", editor.settings.customIcon);

    //Tools
    document.body.style.setProperty("--artimus-eraser-inline", editor.settings.customEraserInline);
    if (editor.settings.toolsUseAccent) {
        document.body.style.setProperty("--artimus-selection-outline", editor.settings.customAccent);
        document.body.style.setProperty("--artimus-eraser-outline", editor.settings.customAccent);
    }
    else {
        document.body.style.setProperty("--artimus-selection-outline", editor.settings.customSelection);
        document.body.style.setProperty("--artimus-eraser-outline", editor.settings.customEraserOutline);
    }

    //Button Colors
    document.body.style.setProperty("--artimus-button-click", editor.settings.customAccent);
    
    //Buttons need a similar system to the HSV system
    document.body.style.setProperty("--artimus-button-normal", buttonColor.hex);

    //The hover and selection are interpolated between the background and accent;
    document.body.style.setProperty("--artimus-button-hover", artimus.HSVToHex({
        h: buttonColor.h + (accentColor.h - buttonColor.h) * 0.25,
        s: buttonColor.s + (accentColor.s - buttonColor.s) * 0.5,
        v: buttonColor.v + (accentColor.v - buttonColor.v) * 0.2,
    }));

    document.body.style.setProperty("--artimus-button-selected", artimus.HSVToHex({
        h: buttonColor.h + (accentColor.h - buttonColor.h) * 0.45,
        s: buttonColor.s + (accentColor.s - buttonColor.s) * 0.65,
        v: buttonColor.v + (accentColor.v - buttonColor.v) * 0.50,
    }));
}