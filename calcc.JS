
function effacer(){
    document.getElementById(M).value.table.InnerHtml+=valeur

     }
    const table = document.getElementById("tableEtudiants");
    const ancienTable = localStorage.getItem("tableEtudiants");
    if (ancienTable) {
        table.innerHTML = ancienTable;
    }

function ajouter(){
   const nom = document.getElementById("Nom").value;
   const prenom= document.getElementById("Prenom").value;
   const age = document.getElementById("Age").value;

}
    if (nom === "" ||  prenom === "" || age === "") {
            alert("Remplir tous les champs.");
            return;
        }
table.innerHTML +=
            "<tr>"+
                "<td>" + nom + "</td>"+
                "<td>" + prenom + "</td>"+
                "<td>" + age + "</td>"+
            "</tr>";


 localStorage.setItem("tableEtudiants", table.innerHTML)
 
 {;

    
        document.getElementById("nom").value = "";
        document.getElementById("prenom").value = "";
        document.getElementById("age").value = "";
        document.getElementById("nom").focus();
    }