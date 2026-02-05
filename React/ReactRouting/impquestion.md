“No, we don’t use <a> tags for internal navigation in React because it reloads the entire page and breaks SPA behavior. Instead, we use Link or NavLink from react-router-dom which navigate without reloading and preserve app state. <a> is only used for external links.”

What is SPA? (Single Page Application)

A Single Page Application (SPA) is a web application that loads only one HTML page initially and then updates the content dynamically using JavaScript without reloading the entire page.

React apps are SPAs by default.

How SPA Works (Simple Explanation)

Browser loads index.html (only once).

React takes over the page.

When you navigate (Home → About → Contact),
React changes only the required components,
without refreshing the whole page.

Why SPA is used?

Because it provides:

✔ Faster navigation

No full page reload → super quick transitions.

✔ Better user experience

Smooth and app-like feel.

✔ Lower server load

Server doesn’t need to send a full page each time.

✔ Preserves state

Data, UI state, form inputs remain until you refresh manually.

Example: SPA vs Traditional Website
Traditional Website

Click a link → full page reload

Browser requests new HTML from server

Slow, state lost

SPA (React)

Click a link → React swaps components

No page reload

Fast, state stays

One-line interview answer

“SPA (Single Page Application) means the app loads one HTML page and updates the content dynamically without page reloads, giving fast, smooth navigation.”