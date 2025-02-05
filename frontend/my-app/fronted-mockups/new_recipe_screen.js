const reader = new FileReader();
const fileInput = document.getElementById("file_input");
const img = document.getElementById("recipe_image");
reader.onload = e => {
  img.src = e.target.result;
}
if (fileInput)
{
    fileInput.addEventListener('change', e => {
    const f = e.target.files[0];
    reader.readAsDataURL(f);
    })
}

var ingredient_button = document.getElementById('add_ingredient');
var ingredient_list = document.getElementById('ingredient_list');

ingredient_button.addEventListener('click', function() {
    const element ='<li id = "ingredient_list"><input type="number" min="0" step="any" class="ig_input" placeholder = 1 id=ingredient_input> <select id=ingredient_input><option value="none"></option><option value="tsp">Tsp</option><option value="tbsp">Tbsp</option><option value="cups">Cups</option><option value="mL">mL</option><option value="Litre">Litres</option></select> <input type="text" placeholder="Ingredient" class="ig_input" id=ingredient_input></input></li>';
    ingredient_list.insertAdjacentHTML('beforeend', element);
})


var instruction_button = document.getElementById('add_instruction');
var instruction_list = document.getElementById('instruction_list');

instruction_button.addEventListener('click', function() {
    const element ='<li><input type="text" class="is_input" placeholder="New Step"></li>';
    instruction_list.insertAdjacentHTML('beforeend', element);
})

var complete_button = document.getElementById("complete_button");
complete_button.addEventListener('click', function(){
    var name = document.getElementById("r_name").value;
    var img = document.getElementById("recipe_image").src;
    var description = document.getElementById("description").value;
    var ingredients = document.querySelectorAll('[id=ingredient_input]');
    var instructions = document.getElementsByClassName('is_input');
    console.log(name, img, description, ingredients, instructions)
})