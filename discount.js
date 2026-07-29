const totalAmount = 700;

if (totalAmount > 2499) {
    const discount = 30;
    const discountAmount = totalAmount / 100 * discount;
    const payment = totalAmount - discountAmount;
    console.log('Need to pay: ', payment);
    console.log('Discount: ', discountAmount);
}
else if (totalAmount > 1199) {
    const discount = 10;
    const discountAmount = totalAmount / 100 * discount;
    const payment = totalAmount - discountAmount;
    console.log('Need to pay: ', payment);
    console.log('Discount: ', discountAmount);
}
else if (totalAmount > 799) {
    const discount = 5;
    const discountAmount = totalAmount / 100 * discount;
    const payment = totalAmount - discountAmount;
    console.log('Need to pay: ', payment);
    console.log('Discount: ', discountAmount);
}
else {
    console.log('No discount');
    console.log('Need to pay: ', totalAmount);
}