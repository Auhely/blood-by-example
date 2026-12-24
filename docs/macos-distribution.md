# BFA · Firma y notarización para macOS

[English overview](#english-overview) · [Contribuir](../CONTRIBUTING.md)

Esta guía cubre el ejecutable de terminal `bfa-install` dentro de un DMG para Mac con Apple Silicon. El instalador compila BFA en el equipo de destino. El ticket del DMG cubre el contenido entregado a Apple. Blood descargado posteriormente se comprueba por separado mediante SHA-256.

## 1. Preparar una copia

Trabaja en una copia limpia de la revisión elegida. Comprueba la versión de BFA y los ejemplos antes de preparar la distribución. Desde la raíz, con la versión de Blood del [catálogo](../agents/index.json) en el PATH, ejecuta estos pasos en la misma terminal. Detente si un comando falla.

```sh
blood run install.blood -- --build-native
file ./bfa-install
shasum -a 256 ./bfa-install
security find-identity -v -p codesigning
xcrun notarytool --version
xcrun --find stapler
WORK="$(mktemp -d)"
mkdir "$WORK/stage"
cp ./bfa-install LICENSE "$WORK/stage/"
BIN="$WORK/stage/bfa-install"
DMG="$WORK/bfa-install-macos-arm64.dmg"
```

Para distribuir, necesitas una identidad **Developer ID Application** con su clave privada en el llavero. Una identidad Apple Development o una firma ad hoc sirven para otras pruebas. Si faltan credenciales, limita el trabajo al ensayo local.

## 2. Elegir el tipo de firma

**Ensayo local**. Usa una copia temporal. Con esta firma se puede comprobar el funcionamiento de Hardened Runtime y el montaje de la imagen. Gatekeeper rechazará la distribución. Omite el envío a Apple y descarta la imagen al terminar.

```sh
IDENTITY=-
TIMESTAMP=--timestamp=none
```

**Distribución con Developer ID**. Empieza con una copia nueva. Selecciona la huella de la identidad válida de tu equipo que mostró `security find-identity`. La firma de distribución requiere un sello de tiempo seguro.

```sh
IDENTITY='REEMPLAZAR_POR_LA_HUELLA_DE_DEVELOPER_ID_APPLICATION'
TIMESTAMP=--timestamp
```

## 3. Firmar de dentro hacia fuera

Los identificadores propuestos son `com.auhely.bfa.install` y `com.auhely.bfa.dmg`. Mantén los mismos identificadores al actualizar. No incluyas otros ejecutables en el directorio de preparación.

```sh
codesign --force --sign "$IDENTITY" "$TIMESTAMP" --options runtime \
  --identifier com.auhely.bfa.install "$BIN"
codesign --verify --strict --verbose=2 "$BIN"
codesign --display --verbose=4 "$BIN"
"$BIN" --help
hdiutil create -volname BFA -srcfolder "$WORK/stage" -format UDZO -fs HFS+ "$DMG"
codesign --sign "$IDENTITY" "$TIMESTAMP" --identifier com.auhely.bfa.dmg "$DMG"
codesign --verify --verbose=2 "$DMG"
hdiutil verify "$DMG"
mkdir "$WORK/mount"
hdiutil attach -nobrowse -readonly -mountpoint "$WORK/mount" "$DMG"
cmp "$BIN" "$WORK/mount/bfa-install"
"$WORK/mount/bfa-install" --help
hdiutil detach "$WORK/mount"
```

Antes de enviar comprueba que la firma del ejecutable indica `runtime`, `Authority=Developer ID Application`, el equipo correcto y `Timestamp`. Si aparece `Signature=adhoc`, termina aquí.

## 4. Enviar únicamente el DMG de distribución autorizado

Este paso transfiere el archivo a Apple. Usa una cuenta del equipo autorizado. Guarda las credenciales una sola vez con el asistente de `notarytool` o usa un perfil existente. Mantén contraseñas y claves fuera del repositorio y del historial de la terminal.

```sh
xcrun notarytool store-credentials "BFA-notary"
xcrun notarytool submit "$DMG" --keychain-profile "BFA-notary" --wait
```

Conserva el identificador devuelto. Consulta el registro incluso cuando la solicitud esté aceptada.

```sh
SUBMISSION_ID='REEMPLAZAR_POR_ID_DE_LA_SOLICITUD'
xcrun notarytool log "$SUBMISSION_ID" --keychain-profile "BFA-notary" "$WORK/notary-log.json"
```

Continúa solo con estado `Accepted`. Si Apple rechaza la solicitud, revisa el registro, corrige la causa y prepara una nueva imagen. Un archivo ZIP admite envío, pero el ticket no se puede adjuntar directamente al ZIP. Por eso usamos un DMG.

## 5. Adjuntar el ticket y validar

```sh
xcrun stapler staple "$DMG"
xcrun stapler validate "$DMG"
codesign --verify --verbose=2 "$DMG"
spctl --assess --type open --context context:primary-signature -vv "$DMG"
shasum -a 256 "$DMG"
```

Guarda la huella final, la revisión, el identificador de solicitud y los resultados. Verifica en otro Mac con Gatekeeper activo y una descarga que conserve la cuarentena. Prueba `./bfa-install`, `bfa --version` y `bfa all --json` en una cuenta sin Blood. Se espera que las 40 lecciones estén verificadas. Conserva la imagen final sin modificarla. Publicar la release es otro paso.

## English overview

Build from a trusted checkout, stage a copy and select one signing mode. The local ad hoc rehearsal checks packaging and Hardened Runtime only. For distribution, use a Developer ID Application identity and a secure timestamp. Sign the command first, then the disk image. Submit the signed DMG with an authorized Keychain profile, review the log and require `Accepted`. Staple and validate the ticket, check Gatekeeper and compute the final checksum. Test the downloaded image on a clean Mac. The commands above keep credentials out of the repository.

## Referencias de Apple

- [Requisitos de firma y Hardened Runtime](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)
- [Empaquetado para macOS](https://developer.apple.com/documentation/xcode/packaging-mac-software-for-distribution)
- [Envío, registro y ticket de notarización](https://developer.apple.com/documentation/security/customizing-the-notarization-workflow)
