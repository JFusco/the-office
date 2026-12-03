---
topics: [office-ui-and-telemetry]
issue: 'https://github.com/jfusco/the-office/issues/1166'
issues: ['https://github.com/jfusco/the-office/issues/1166']
---

# PM queue by project

The PM queue opens with an alphabetical list of projects and a count of current tickets for each project. A project opens its active, queued, waiting, and stopped groups. This makes it possible to find work by project from any office view. Ticket actions use the project ID, including when another project uses the same ticket key. Back restores the ticket action while a live status change moves the ticket between groups.

Team updates wraps long titles and URLs inside the panel and scrolls vertically when needed. The drawer header gives Back room beside the current title and reserves the close control. The assignee form uses the shared select, and the outbox introduces its empty state with the existing panel spacing token.

Synthetic browser coverage checks project routing, duplicate ticket keys, live focus restoration, URL wrapping at desktop and phone widths, the settings breadcrumb, and the outbox empty state. [Delivery issue #1166](https://github.com/JFusco/the-office/issues/1166)
