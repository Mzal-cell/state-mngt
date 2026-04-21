# Understanding The Decision (Part 1)

## Why could you not just hold the state in TemperatureInput?
+ In React, siblings cannot "talk" to each other directly; they can only receive data from their parent.
+ If the state lived in TemperatureInput, the TemperatureDisplay would have no way to access it. 

## What is the "lowest common ancestor" rule?
+ You should lift state up only as high as necessary. 
+ You find the first parent component that sits above all the children that need that specific data. 
+ Lifting it higher (e.g., to the App root) creates unnecessary re-renders for unrelated components.

## When does lifting state up become painful?
+ It becomes "Prop Drilling" when you have to pass a piece of state through five levels of components that don't actually use the data, just to get it to a child at the bottom. 
+ This makes the code brittle and hard to refactor.

# When Context is overkill
* Context solves the problem of "Prop Drilling," where data is passed through middle-man components that don't need it. 
* However, prop drilling is perfectly fine if you are only going 1 or 2 levels deep; it keeps the data flow explicit and easy to trace. 
* Making "global state for everything" is an anti-pattern because it makes components less reusable, such that a component tied to a Context cannot be easily moved to another project without taking that Context with it. 
* Additionally, any change to a Context value forces all consuming components to re-render, which can kill performance if used for high-frequency data (like typing in a form).