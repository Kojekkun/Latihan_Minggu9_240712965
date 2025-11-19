function fn_ValForm() {
    var sMsg = "";

    if (document.getElementById("name").value == "") {
        sMsg += "\n* Anda belum mengisikan nama";
    }

    var email = document.getElementById("email").value;
    if (email == "") {
        sMsg += "\n* Anda belum mengisikan email";
    }

    var emailRegex = /^[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9]@[a-z0-9][a-z0-9_\.-]{0,}[a-z0-9][\.][a-z0-9]{2,4}$/;

    if (email != "" && !emailRegex.test(email)) {
        sMsg += "\n* Format email tidak valid";
    }

    if (document.getElementById("message").value == "") {
        sMsg += "\n* Anda belum mengisikan pesan";
    }

    if (sMsg != "") {
        alert("Peringatan:\n" + sMsg);
        return false;
    }

    return true;
}
