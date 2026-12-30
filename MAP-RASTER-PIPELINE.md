# Eigene Leonida-Rasterkarte

## Verbindliche Regeln
- Keine fremden Kartenkacheln, Karten-CDNs oder Satelliten-Tiles.
- Die Kartenfläche übernimmt exakt das Seitenverhältnis der importierten Original-Rasterquelle.
- Koordinaten werden in nativen Pixeln der höchsten vorhandenen Quelldetailstufe gespeichert.
- Jede freigegebene Zoomstufe besitzt ein eigenes lokales Kachelset und eine dokumentierte Rasterauflösung.
- Der maximale Zoom wird aus der tatsächlichen Quellauflösung berechnet. Kein Upscaling als vermeintliche Detailstufe.
- Fehlende Originaldaten führen zu "Kartenquelle fehlt", nicht zu einem fremden Fallback oder einem künstlichen Platzhalter.

## Originalmaterial importieren
Benötigt wird eine eigene hochauflösende Rasterdatei aus dem Spiel, beispielsweise eine aus Original-Spielmaterial rekonstruierte Gesamtkarte. Die Datei wird nicht von einem fremden Kachelserver geladen. Sie muss bereits eine echte, aus Original-Spielmaterial rekonstruierte Satelliten-/Luftbilddarstellung enthalten; der Generator erzeugt keine erfundene Satellitenoptik aus einer schematischen Posterkarte.

Installation: python -m pip install Pillow

Ausführung: python tools/build_map_tiles.py /pfad/zur/originalen-leonida-karte.png --output .

Die Pipeline erzeugt assets/maps/tiles/{z}/{x}_{y}.webp sowie data/map-tile-manifest.json mit Quellhash, Abmessungen, Seitenverhältnis, Kachelmatrix und maximalem nativen Zoom.

## Auflösungslogik
Die höchste Zoomstufe ist immer die Originalauflösung. Niedrigere Zoomstufen sind eigenständige, heruntergerechnete Rasterebenen. Die Pipeline verweigert eine Zoomstufe, die eine Hochskalierung der Quelle erfordern würde. Die Zahl echter Zoomstufen hängt von der tatsächlichen Pixelauflösung ab. 26 Stufen sind nur möglich, wenn die Quelle auf beiden Achsen mindestens 256 × 2^25 Pixel besitzt. Eine kleinere Quelle erhält entsprechend weniger echte Stufen; die UI darf keine fehlenden Stufen vortäuschen.

## Koordinaten
x = Pixelposition von links nach rechts in der Originalquelle. y = Pixelposition von oben nach unten. Der Leaflet-CRS.Simple-Adapter skaliert diese Werte durch 2 ** maxZoom. Quest-/POI-IDs bleiben unabhängig von der Bildauflösung stabil. Bei einem neuen Masterbild muss eine dokumentierte Georeferenzierung die Koordinaten übertragen.

## Status
Aktuell: awaiting_source. In diesem Branch liegt keine verifizierte originale Leonida-Rasterdatei. Deshalb wurden noch keine echten Kacheln generiert.
