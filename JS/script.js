const formCad = document.querySelector("#cadastro");
const submit = document.querySelector("#cad");

// cadastro de aluno
const inputName = document.querySelector("#nomeComp");
const inputAge = document.querySelector("#idade");
const inputClass = document.querySelector("#nomeComp");
const inputGrade = document.querySelector("#nomeComp");
const inputGrade2 = document.querySelector("#nomeComp");

// registro de alunos
const ttStudant = document.querySelector("#tt-alunos");
const approvedStudant = document.querySelecto("#apAlunos");
const repprovedStudant = document.querySelector("#rpAlunos");

// lista de alunos
const studantList = document.querySelector("#lista-alunos");
const studant = document.querySelector("#aluno");

// array de estudantes ficticios
let studantListFic = [
  {
    nameComplet: "Fulano da silva",
    ageStudant: "18",
    classStudat: "3m1",
    gradeStudant: "10",
    gradeStudant2: "10",
    average: "10",
    situation: "Aprovado",
  },

  {
    nameComplet: "cara legal",
    ageStudant: "18",
    classStudat: "3m2",
    gradeStudant: "7",
    gradeStudant2: "4",
    average: "5.5",
    situation: "Reprovado",
  },

  {
    nameComplet: "cara nem tanto legal",
    ageStudant: "18",
    classStudat: "3m1",
    gradeStudant: "10",
    gradeStudant2: "8",
    average: "9",
    situation: "Aprovado",
  },

  {
    nameComplet: "cara nao legal",
    ageStudant: "18",
    classStudat: "3m3",
    gradeStudant: "10",
    gradeStudant2: "4",
    average: "7",
    situation: "Aprovado",
  },

  {
    nameComplet: "cara daora",
    ageStudant: "18",
    classStudat: "3m2",
    gradeStudant: "10",
    gradeStudant2: "2",
    average: "6",
    situation: "Aprovado",
    A,
  },
];

// situaçoes
const RP = "Reprovado";
const AP = "Aprovado";

// botao remover aluno
const remove = document.querySelector("#remove");

// funcao de remover aluno

// funcao que cria o span dentro do aluno
function addInfo(info, clas) {
  const infoStudant = document.createElement("span");

  infoStudant.textContent = info;

  if (clas) {
    infoStudant.classList.add(clas);
  }

  return infoStudant;
}

// funcao que mostra os alunos iniciais "pre-set"
function showStudant() {
  studantList.forEach(function (studant, i) {
    const newStudant = document.createElement("li");

    newStudant.appendChild(addInfo(remove, "material-symbols-outlined"));
    newStudant.appendChild(addInfo(studant.nameComplet));
    newStudant.appendChild(addInfo(studant.ageStudant));
    newStudant.appendChild(addInfo(studant.classStudant));
    newStudant.appendChild(addInfo(studant.gradeStudant));
    newStudant.appendChild(addInfo(studant.gradeStudant2));
    newStudant.appendChild(addInfo(studant.average));
    newStudant.appendChild(addInfo(studant.situation));

    if (studant.situation.trim() === "Aprovado") {
    }
  });
}

formCad.addEventListener("submit", (event) => {
  event.preventDefault();

  let nameComplete = inputName.value.trim();
  let ageStudant = inputAge.value.trim();
  let classStudat = inputClass.value.trim();
  let gradeStudant = inputGrade.value.trim();
  let gradeStudant2 = inputGrade2.value.trim();
  let averageNew = number(gradeStudant) + number(gradeStudant2);
  let situation;

  if ((averageNew) => 6) {
    situation = "Aprocado";
    addStudant(
      nameComplet,
      ageStudant,
      classStundat,
      gradeStudant,
      gradeStudant2,
      averageNew,
      situation,
    );
  } else {
    situation = "Aprocado";
    addStudant(
      nameComplet,
      ageStudant,
      classStundat,
      gradeStudant,
      gradeStudant2,
      averageNew,
      situation,
    );
  }
});

showStudant();
