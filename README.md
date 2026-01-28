This application uses server-side pagination to fetch artwork data page by page from the Art Institute of Chicago API.

Row selection persistence is achieved by storing only artwork IDs in a Set. When a page is loaded, selected rows are rehydrated by matching current page IDs against this Set.

No data from other pages is cached or prefetched, ensuring optimal performance and compliance with the assignment constraints.
