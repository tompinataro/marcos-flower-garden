# Marco's Flower Garden

A standalone static Progressive Web App for plant photo flashcards.

The front of each card shows a plant photo. The reverse shows the plant name and optional notes.

## Run Locally

From this folder:

```sh
python3 -m http.server 5175
```

Then open:

```text
http://localhost:5175
```

## Add Plant Photos

1. Put plant photos in `assets/plants/`.
2. Edit `app.js`.
3. Add each photo to the `cards` array:

```js
{
  image: './assets/plants/example.jpg',
  name: 'Hydrangea',
  note: 'Seen in Marco's flower garden.'
}
```

When published, this app can be hosted separately from the Italian flashcards app.
