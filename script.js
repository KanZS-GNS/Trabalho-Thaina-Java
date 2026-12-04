const main = document.querySelector("#calculators");

function addText(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);
    return element;
}

function createForm(id, title) {
    const form = document.createElement("form");
    form.id = id;
    const heading = addText(form, "h2", title);
    heading.id = id + "-title";
    form.setAttribute("aria-labelledby", heading.id);
    main.append(form);
    return form;
}

function addField(form, field, id, labelText) {
    const label = addText(form, "label", labelText);
    label.htmlFor = id;
    field.id = id;
    field.required = true;
    form.append(field);
}

function addNumber(form, id, labelText, min, step = "any") {
    const input = document.createElement("input");
    input.type = "number";
    input.min = min;
    input.step = step;
    addField(form, input, id, labelText);
    return input;
}

function addResult(form, id, buttonText) {
    const result = document.createElement("output");
    result.id = id;
    result.textContent = "Resultado: —";
    result.setAttribute("aria-live", "polite");

    for (const field of form.elements) {
        result.htmlFor.add(field.id);
    }

    const button = addText(form, "button", buttonText);
    button.type = "submit";
    form.append(result);
    return result;
}

const bmiForm = createForm("bmi-form", "Índice de Massa Corporal");
const bmiWeight = addNumber(bmiForm, "bmi-weight", "Peso (kg)", "0.01");
const bmiHeight = addNumber(bmiForm, "bmi-height", "Altura (m)", "0.01");
const bmiResult = addResult(bmiForm, "bmi-result", "Calcular IMC");

bmiForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const weight = Number(bmiWeight.value);
    const height = Number(bmiHeight.value);
    const bmi = weight / height ** 2;
    const result = bmi.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    bmiResult.textContent = `IMC: ${result} kg/m²`;
});

const bmrForm = createForm("bmr-form", "Taxa metabólica basal");
addText(bmrForm, "p", "Estimativa de gasto de energia em repouso para adultos de 19 a 78 anos.");
const bmrWeight = addNumber(bmrForm, "bmr-weight", "Peso (kg)", "0.01");
const bmrHeight = addNumber(bmrForm, "bmr-height", "Altura (cm)", "1");
const bmrAge = addNumber(bmrForm, "bmr-age", "Idade (anos)", "19", "1");
bmrAge.max = "78";

const sex = document.createElement("select");
const sexOptions = [
    { label: "Selecione", value: "" },
    { label: "Feminino", value: "female" },
    { label: "Masculino", value: "male" }
];

for (const option of sexOptions) {
    const item = addText(sex, "option", option.label);
    item.value = option.value;
}

addField(bmrForm, sex, "bmr-sex", "Sexo usado na fórmula");
const bmrResult = addResult(bmrForm, "bmr-result", "Calcular TMB");

bmrForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const weight = Number(bmrWeight.value);
    const height = Number(bmrHeight.value);
    const age = Number(bmrAge.value);
    const adjustment = sex.value === "male" ? 5 : -161;
    const bmr = 10 * weight + 6.25 * height - 5 * age + adjustment;
    const result = Math.round(bmr).toLocaleString("pt-BR");

    bmrResult.textContent = `TMB estimada: ${result} kcal/dia`;
});

const salaryForm = createForm("salary-form", "Salário líquido");
const grossSalary = addNumber(salaryForm, "gross-salary", "Salário bruto (R$)", "0", "0.01");
const deductions = addNumber(salaryForm, "deductions", "Total de descontos (R$)", "0", "0.01");
deductions.defaultValue = "0";
const salaryResult = addResult(salaryForm, "salary-result", "Calcular salário");

salaryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const gross = Number(grossSalary.value);
    const totalDeductions = Number(deductions.value);

    if (totalDeductions > gross) {
        salaryResult.classList.add("error");
        salaryResult.textContent = "Os descontos devem ser de até o valor do salário bruto.";
        return;
    }

    const result = (gross - totalDeductions).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    salaryResult.classList.remove("error");
    salaryResult.textContent = `Salário líquido: ${result}`;
});