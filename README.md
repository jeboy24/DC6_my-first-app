1. Why do we await params in Next.js 16?

We use await params because Next.js 16 needs us to wait for the route information before getting values like the slug.

2. When does loading.tsx show, and when does error.tsx show?

loading.tsx appears while the page is still loading. Meanwhile, error.tsx appears when something goes wrong or an error happens on the page.

3. Why must error.tsx start with "use client"?

Because the error page needs to use client-side features, like clicking the Try again button to reload the page after an error.