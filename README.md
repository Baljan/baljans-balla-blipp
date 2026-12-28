# :coffee: :coffee: Baljans Balla Blipp :coffee: :coffee:

This is a small project for the _blipp_ system for coffee.

## Development

Can be run for example using.

```
npm run dev
```

Will then be reachable at `http://localhost:3000`. To run in a testing environment you can add the `testing` and `theme` URL parameters.

- `testing` removes the API call. Shows success or failure based on if any characters were typed before submission (Enter).
- `theme` takes the name of a theme and overrides any other theme that would be selected.

Example of an url with valid parameters `http://localhost:3000/?testing&theme=christmas`.

## Pages

- `/` is the blipp itself. A new iPad is set up by opening `/?pwa`, which asks for the token of the blipp, found in the cafesys admin.
- `/admin` is where IT schedules, locks and uploads themes, writes messages and sees whether the blipps are running. It needs the cafesys permission `baljan.manage_blipp`, which nobody has until it is given to a group in the cafesys admin.
- `/temabyggare` is for anybody who wants to make a theme. It saves a zip file, which IT uploads on `/admin`.

A blipp fetches its settings every five minutes and reloads itself once a day. Set `SLACK_BLIPP_WEBHOOK_URL` in cafesys to be told in Slack when one goes quiet.

## Contributors

- Gustav Blomér ([@gustavkj](https://github.com/gustavkj))
- Johan Lindell ([@lindell](https://github.com/lindell))
- Olle Vidner ([@ovidner](https://github.com/ovidner))
- Tobias Lundgren ([@lundgren2](https://github.com/lundgren2))
- Emil Nilsson ([@emil19](https://github.com/emil19))
