const comments = ["It works!!!", "I have recieved mine!!😊", "surprising worked😁"]
const container = document.getElementById('comments');

comments.forEach(Comment=>{
    const div = document.createElement('div');
    div.textcintent = Comment ;
    container.appendChild(div);
})