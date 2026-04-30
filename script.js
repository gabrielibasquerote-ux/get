const form = document.querySelector('#post-form');
const inputTitle = document.getElementById('input-title');
const inputBody = document.getElementById('input-body');

const responsePostagem = document.getElementById('response-post');

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

form.addEventListener('submit', async function(event){
    event.preventDefault();

    const novaPostagem = {
        title: inputTitle.value,
        body: inputBody.value,
        userId: 1
    };

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaPostagem)
    });
    
    const retornoAPI = await response.json();

    responsePostagem.textContent = JSON.stringify(retornoAPI, null, 2);

    form.reset();
});

const btnGet = document.getElementById('btn-get');
const postList = document.getElementById('post-list');

btnGet.addEventListener('click', async () => {

    postList.innerHTML = "Carregando...";

    const resposta = await fetch(`${API_URL}?_limit=5`);
    const posts = await resposta.json();

    postList.innerHTML = "";

    posts.forEach(post => {
        const li = document.createElement('li');
        li.innerText = post.title;
        postList.appendChild(li);
    });

});