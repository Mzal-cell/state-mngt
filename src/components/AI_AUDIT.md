# Decisions Owned

## State Placement: 
- I placed the temperature state in TemperaturePage rather than the App root. 
*Reason:*  Only the input and display need this data; lifting it higher would have violated the "lowest common ancestor" rule and caused unnecessary overhead.

## Context Usage: 
- I reached for Context for the Theme because theme settings usually affect the entire application (Navbars, Footers, Cards). 
- I rejected Context for the Temperature state because that data is localized to one specific feature and is easily managed via simple props.