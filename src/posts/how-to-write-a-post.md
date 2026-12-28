---
title: How to write a post
date: 2026-12-28
summary: Each post is a text file. This one is a draft, so you’ll only see it on your own computer.
draft: true
---

Every post is a file in `src/posts`. To start a new one, copy this file and rename it. The file’s name is used as the address, so `my-first-post.md` ends up at `/posts/my-first-post`.

The title, the date and a one-line summary go at the top, between the two lines of dashes. The summary appears under the title, and people also see it when somebody shares a link to the post. The card on the Posts page shows the first few lines of the post itself. When it's ready, take out `draft: true` and it'll go live the next time you publish the site.

## What you can put in one

Posts are written in Markdown, so you can use _italics_ and **bold**, link to [another page](/playground) or [another site](https://goods.so), and put `code` in a sentence. If you type straight quotes, the site turns them into "curly ones" for you.

- Start a line with a dash to make a list
- Each new dash is another item
  - Put two spaces before the dash to start a list inside this one

1. You can use numbers instead
2. If you get the numbers wrong, the site will still count properly

> Start a line with this arrow if you're quoting somebody.

### Pictures

Make a folder in `public/images/posts` with the same name as the post, and put its pictures in there. They'll be as wide as the text unless the file is too small for that.

![A tabby cat looking up at the camera](/images/about/image-5.jpg "The words in quotes become the caption.")

### Code

Put three backticks on a line of their own to start a block of code, and three more to end it.

```js
const posts = getPosts();
const [latest] = posts;
```

This post won't ever go live while it's marked as a draft, so you can delete it once you know how all of this works.
