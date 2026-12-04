const formCad = document.querySelector("#cadastro");
const submit = document.querySelector("#cad");

// cadastro de aluno
const inputName = document.querySelector("#nomeComp");
const inputAge = document.querySelector("#idade");
const inputClass = document.querySelector("#turma");
const inputGrade = document.querySelector("#nota1");
const inputGrade2 = document.querySelector("#nota2");

// registro de alunos
const ttStudant = document.querySelector("#tt-alunos");
const approvedStudant = document.querySelector("#apAlunos");
const repprovedStudant = document.querySelector("#rpAlunos");

// lista de alunos
const studantList = document.querySelector("#lista-alunos");

// array de estudantes ficticios
let studantListFic = [
  {
    nameComplet: "Fulano da silva",
    ageStudant: "18",
    classStudant: "3m1",
    gradeStudant: "10",
    gradeStudant2: "10",
    average: "10",
    situation: "Aprovado",
  },

  {
    nameComplet: "cara legal",
    ageStudant: "18",
    classStudant: "3m2",
    gradeStudant: "7",
    gradeStudant2: "4",
    average: "5.5",
    situation: "Reprovado",
  },

  {
    nameComplet: "cara nem tanto legal",
    ageStudant: "18",
    classStudant: "3m1",
    gradeStudant: "10",
    gradeStudant2: "8",
    average: "9",
    situation: "Aprovado",
  },

  {
    nameComplet: "cara nao legal",
    ageStudant: "18",
    classStudant: "3m3",
    gradeStudant: "10",
    gradeStudant2: "4",
    average: "7",
    situation: "Aprovado",
  },

  {
    nameComplet: "cara daora",
    ageStudant: "18",
    classStudant: "3m2",
    gradeStudant: "10",
    gradeStudant2: "2",
    average: "6",
    situation: "Aprovado",
  },
];

// situaçoes
const RP = "Reprovado";
const AP = "Aprovado";

// botao remover aluno
const remove = document.querySelector("#remove");

// funcao de remover aluno

// funcao que cria o span dentro do aluno
function addInfo(info, clas, i) {
  const infoStudant = document.createElement("span");

  infoStudant.textContent = info;

  if (info === "close") {
    infoStudant.classList.add(clas);

    infoStudant.addEventListener("dblclick", () => {
      studantListFic.splice(i, 1);
      showStudant();
    });
  } else if (clas) {
    infoStudant.classList.add(clas);
  }

  return infoStudant;
}

// funcao que mostra os alunos iniciais "pre-set"
function showStudant() {
  studantList.innerHTML = "";

  if (studantListFic.length === 0) {
    const nada = document.createElement("p");
    nada.innerHTML = "Não há estudantes cadastrados no momento!";
    nada.classList.add("semAluno");
    studantList.appendChild(nada);
  }

  studantListFic.forEach(function (studant, i) {
    const newStudant = document.createElement("li");

    newStudant.classList.add("aluno");

    newStudant.appendChild(addInfo("close", "material-symbols-outlined", i));
    newStudant.appendChild(addInfo(studant.nameComplet));
    newStudant.appendChild(addInfo(studant.classStudant));
    newStudant.appendChild(addInfo(studant.ageStudant));
    newStudant.appendChild(addInfo(studant.gradeStudant));
    newStudant.appendChild(addInfo(studant.gradeStudant2));
    newStudant.appendChild(addInfo(studant.average));

    if (studant.situation === "Aprovado") {
      newStudant.appendChild(addInfo(studant.situation, "Ap"));
    } else {
      newStudant.appendChild(addInfo(studant.situation, "Rp"));
    }

    studantList.appendChild(newStudant);
  });
}

function addStudant(
  name,
  age,
  classStudant,
  grade1,
  grade2,
  average,
  situation,
) {
  const newStudant = {
    nameComplet: name,
    ageStudant: age,
    classStudant: classStudant,
    gradeStudant: grade1,
    gradeStudant2: grade2,
    average: average,
    situation: situation,
  };

  studantListFic.push(newStudant);

  showStudant();
}

formCad.addEventListener("submit", (event) => {
  event.preventDefault();

  let nameComplete = inputName.value.trim();
  for (studant of studantListFic) {
    if (studant.nameComplet === nameComplete) {
      formCad.reset();
      alert("Já existe um aluno com esse nome!");
      return;
    }
  }
  let ageStudant = inputAge.value;
  if (ageStudant > 18) {
    alert("A idade não pode ser maior que 18!!!");
    formCad.reset();
    return;
  } else if (ageStudant < 5) {
    alert("O aluno tem q ter pelo menos 5 aninhos!!!");
    formCad.reset();
    return;
  }

  let classStudant = inputClass.value;
  if (classStudant === "vazio") {
    alert("insira uma turma papa proseguir!");
    formCad.reset();
  }

  let gradeStudant = Number(inputGrade.value);
  if (gradeStudant > 10) {
    alert("Insira uma nota menor ou igual a 10!!! (PRIMEIRA NOTA)");
    formCad.reset();
    return;
  } else if (gradeStudant < -1) {
    alert("Insira uma nota maior ou igual a 0!!! (PRIMEIRA NOTA)");
    formCad.reset();
    return;
  }

  let gradeStudant2 = Number(inputGrade2.value);
  if (gradeStudant2 > 10) {
    alert("Insira uma nota menor ou igual a 10!!! (SEGUNDA NOTA)");
    formCad.reset();
    return;
  } else if (gradeStudant2 < -1) {
    alert("Insira uma nota maior ou igual a 0!!! (SEGUNDA NOTA)");
    formCad.reset();
    return;
  }

  let averageNew = (gradeStudant + gradeStudant2) / 2;
  let situation;

  if (averageNew >= 6) {
    situation = "Aprovado";
  } else {
    situation = "Reprovado";
  }

  addStudant(
    nameComplete,
    ageStudant,
    classStudant,
    gradeStudant,
    gradeStudant2,
    averageNew,
    situation,
  );

  formCad.reset();
});

showStudant();
