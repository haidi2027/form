function validateForm(){
    let x = document.getElementById("text").value;
    let pass = document.getElementById("password").value;
    let password = document.getElementById("passwordd").value;
    let phone = document.getElementById("phone").value;

    if(x.length < 3){
        alert("username must be at least 3 characters");
        return false
    }
    else if(x.length > 10){
        alert("username must be max 10 characters");
        return false
    }

    else if( pass.length < 8){
        alert(" your password must be at least 7 characters and contain  numbers  ");
        return false
    }
    else if( pass !== password ){
        alert(" password do not match !")
        return false
    }
    else if( phone.length < 11){
        alert(" please complete your phone number")
        return false
    }
    

}
validateForm()

    // --- الشهور ---
    let months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let selectMonths = document.getElementById("months");

    for (let i = 0; i < months.length; i++) {
        let option = document.createElement("option");
        option.value = i + 1;     
        option.text = months[i];  
        selectMonths.appendChild(option);
    }

    // --- الأيام (1 → 31) ---
    let selectDays = document.getElementById("days");

    for (let d = 1; d <= 31; d++) {
        let option = document.createElement("option");
        option.value = d;
        option.text = d;
        selectDays.appendChild(option);
    }

    // --- السنين (1965 → 2025) ---
    let selectYears = document.getElementById("years");

    for (let y = 1965; y <= 2025; y++) {
        let option = document.createElement("option");
        option.value = y;
        option.text = y;
        selectYears.appendChild(option);
    }
