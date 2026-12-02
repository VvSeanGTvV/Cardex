CARDEX - open index.html in any browser (no server needed).
Add a car:      data/cars.js    (copy a block; "engine" = an id from data/engines.js)
Add an engine:  data/engines.js
Brands, logos, tag colours: data/brands-tags.js
Spec rows / compare rules:  CX.carSpecs in js/cars.js, CX.engSpecs in js/engines.js
Images: put files in an img/ folder and use paths like "img/supra1.jpg". Empty = auto placeholder.

DOWNLOAD ZIP: put a zip at models/<carId>/<carId>.zip (or downloads/<carId>.zip) and a Download button appears on that car. Per config: models/<carId>/<carId>-<config-label>.zip. Or set download:'path.zip' on a car/config.
CONFIG TEXT: a config can override short and desc; leave them out (or empty) to use the default config's.
