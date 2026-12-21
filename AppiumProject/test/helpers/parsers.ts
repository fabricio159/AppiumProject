export const parsePrice = (price: string) => {
    parseFloat(price.replace(/[^0-9.]/g, ''));
}