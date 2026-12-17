# Sources
Chiffres et captures : document « Passation Projet 5 v2 » (13/12/2026) et mesures faites dans MeVisLab 5.0 le 15/12/2026 (réseau ss.mlab, binôme Haitam Tedbir et Malak).
- Données : MRHead.nrrd, 256 × 256 × 130, voxels 1 × 1 × 1,3 mm.
- Seuils IT_LCR/IT_SG/IT_SB : 1–40, 41–83, 84–130. Volumes (mL) : 54,37 / 838,44 / 544,68 (seuils) ; 169,50 / 632,14 / 636,03 (k-moyennes). CalculateVolume (IT_SB) : 544,68 mL.
- Otsu multiple (3 seuils, lu dans MeVisLab) : classes 26–61, 62–81, 82–165 ; 214,44 / 603,33 / 605,42 mL. Les intensités 1 à 25 sont classées comme fond.
- Dice k-moyennes/seuils : 0,486 / 0,860 / 0,923 ; k-moyennes/Otsu : 0,807 / 0,927 / 0,975. Centres : 43,8 ; 70,5 ; 90,2.
- Volume total par seuils : 2 042,71 mL avant SubImage, 1 437,49 mL après.
- Segmentation manuelle (15/12/2026, dice.py v3) : coupe 65, zone 40 × 40 (1 600 voxels de tissu) ; 323 voxels LCR, 123 SB, 1 154 SG (reste de la zone). Dice manuel : seuils 0,545 / 0,772 / 0,403 ; Otsu 0,637 / 0,682 / 0,389 ; k-moyennes 0,708 / 0,703 / 0,382.
- Démonstration en direct : coupe 65 de MRHead.nrrd, masque recalculé en Python avec les réglages de la passation. Proche du masque MeVisLab, pas identique. Pourcentages de la coupe (seuils 7,9 / 82,3 / 9,8 % ; k-moyennes 22,1 / 52,5 / 25,5 %), pas du volume.
