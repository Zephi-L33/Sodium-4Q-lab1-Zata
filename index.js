function validateForm() {
    let buyerName = document.forms["checkout-form"]["buyerName"].value;
    document.forms["checkout-form"]["buyerName"].value = buyerName.trim();
    if (buyerName.trim() === "") {
        alert("input a valid name!");
        return false;
    }
    return true;

}