export const toPascalCase = (str: string): string => {
    return str.replace(/(^\w|[\s-_]\w)/g, match => match.replace(/[\s-_]/, '').toUpperCase());
};
