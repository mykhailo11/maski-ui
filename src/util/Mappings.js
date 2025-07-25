export const filesMapping = (files, placeholder) => files ?
    //Object.values(files).map(data => `data:image/png;base64,${data}`) :
    files :
    [placeholder];