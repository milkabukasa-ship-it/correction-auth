let word=prompt("es-tu connecté?(oui/non)");
let role=prompt("quel est ton rôle?(admin/utilisateur/invité)");
if (word=="oui") {
    if (role=="admin") {
        console.log("bienvenue admin");
    }
    if (role=="utilisateur"){
        console.log("bienvenue utilisateur");
    }
    if (role=="invité"){
        console.log("Accès restreint");
    }
}else if (word=="non"){
    console.log ("veuillez vous connecter");
}else (console. log (" Accès restreint "));