<!-- 1. Why do we await params in Next.js 16?

We use await params because Next.js 16 needs us to wait for the route information before getting values like the slug.

2. When does loading.tsx show, and when does error.tsx show?

loading.tsx appears while the page is still loading. Meanwhile, error.tsx appears when something goes wrong or an error happens on the page.

3. Why must error.tsx start with "use client"?

Because the error page needs to use client-side features, like clicking the Try again button to reload the page after an error. -->

1. Which of your files are Client Components, and why?

My ProjectSearch.js and FavoriteButton.js are Client Components because they need to respond to user actions, like typing in the search box and clicking the Favorite button.

2. Why is your /projects page not a Client Component?

My /projects page stays a Server Component because it only gets and displays the project list. It doesn't need user interaction, so there's no reason to make it a Client Component.

3. How does the list get from the server page to the search box?

The /projects page passes the project list to ProjectSearch.js using props. The search component then uses that list to show matching projects as I type.