//your JS code here. If required.
let btn = document.getElementById("submit");
btn.addEventListener("click", addBook);

function addBook(event){
	event.preventDefault();
	
	let title = document.getElementById("title").value;
	let author = document.getElementById("author").value;
	let isbn = document.getElementById("isbn").value;

	let tbody = document.getElementById("book-list");
	tbody.innerHTML += `
				<tr>
					<td>${title}</td>
					<td>${author}</td>
					<td>${isbn}</td>
					<td><button class="delete">x</button></td>
				</tr>
				`;

let rows = document.querySelectorAll(".delete");
	rows.forEach((row) => {
		row.addEventListener("click", deleteBook);
	});
}

function deleteBook(event){
	let td = event.target.parentElement;
	let tr = td.parentElement;
	tr.remove();
}