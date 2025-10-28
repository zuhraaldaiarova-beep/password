function login (){
    let password=prompt("сыр созду жазыныз!")
    switch (password) {
    case'123':
    alert("сыр соз туура эмес")
        break;
        case"12345":
        alert("туура,кош келиниз!")
        break;
        case"123456":
        alert('сыр созунузду унутуп калднызбы?')
        break;
    default:
        alert("сыр созунузду калыбына келтиргиниз келеби ?")
        break;
}
}
login()