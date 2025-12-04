document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('form');
    const table = document.getElementById('table');
    const dbtn = document.getElementById('deleteBtn');
    const deleteclass = document.getElementById('deleteclass');

    let deleteFormVisible = false;


    const dataInsertTbl = async () => {
        await fetch('/fetch', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(res => res.json()).then(data => {
            if (data.success) {
                let rows = ` <tr>
                    <td>ID</td>
                    <td>Student Name</td>
                    <td>Student Email</td>
                    <td>Mobile Number</td>
                    <td>Course</td>
                    <td>Gender</td>
                </tr>`;
                data.data.forEach(item => {
                    rows += `<tr>
                        <td>${item.id}</td>
                        <td>${item.name}</td>
                        <td>${item.email}</td>
                        <td>${item.mn}</td>
                        <td>${item.course}</td>
                        <td>${item.gender}</td>
                    </tr>`;
                });
                table.innerHTML = rows;
            }
        });
    };
    dataInsertTbl();



    dbtn.addEventListener('click', () => {

        if (deleteFormVisible) return; 
        deleteFormVisible = true;

        const deleteForm = document.createElement('form');
        deleteForm.id = 'deleteForm';
        deleteForm.method = 'post';

        const label = document.createElement('label');
        label.htmlFor = 'id';
        label.textContent = 'Student ID:';

        const input = document.createElement('input');
        input.type = 'text';
        input.name = 'id';
        input.id = 'id';
        input.required = true;

        const br = document.createElement('br');

        const submit = document.createElement('input');
        submit.type = 'submit';
        submit.value = 'Delete Student';

        deleteForm.append(label, input, br, submit);
        deleteclass.appendChild(deleteForm);


        deleteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('id').value;
            fetch('/delete', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ ID: id })
            }).then(res => res.json()).then(data => {
                if (data.success) {
                    dataInsertTbl();
                    deleteclass.innerHTML = '';
                    dletet = false;
                }
            });
        });
    });






    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const mn = document.getElementById('mn').value;
        const course = document.getElementById('course').value;
        const gender = document.querySelector('input[name="Gender"]:checked').value;

        fetch('/insert', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, mn, course, gender })
        }).then(res => res.json()).then(data => {
            if (data.success) {
                dataInsertTbl();
                form.reset();
            }
        });

    });
}); 