---
title: How to write a post
date: 2026-12-28
summary: A post is one text file. This one is a draft, so it only shows up on your own computer.
draft: true
---

Every post is a file in `src/posts`. To start one, copy this file and give it a new name. The name becomes its address, so `my-first-post.md` ends up at `/posts/my-first-post`.

At the top, between the two lines of dashes, go the title, the date and one line about it. That line goes under the title, and it's what people see when somebody shares a link. The card on the Posts page is made from how the post begins. Take out `draft: true` when it's ready, and it goes live the next time the site does.

## What you can put in one

It's Markdown, so you can write _like this_ or **like this**, link to [another page](/playground) or [another site](https://goods.so), and mention `code` as you go. Straight quotes turn into "proper ones" by themselves.

- A dash starts a list
- And another carries it on
  - Two spaces in front puts one list inside another

1. Numbers work as well
2. They count themselves

> A line that starts like this is a quote, for something that deserves a moment to itself.

### Pictures

Put pictures in `public/images/posts`, in a folder with the same name as the post. Each one is as wide as the text, and it's never shown larger than it can carry.

![A tabby cat looking up at the camera](/images/about/image-5.jpg "What's in quotes goes underneath.")

### Code

Three backticks on their own line start a block of code, and three more end it.

```js
const posts = getPosts();
const [latest] = posts;
```

That's all of it. This one never leaves your computer, so keep it, change it or delete it.
