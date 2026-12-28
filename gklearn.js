async function getGkData(event) {
    event.preventDefault()
    let response = await fetch('http://localhost:8000/get-gk')
    let res = await response.json()
    console.log(res.data)
    let result = res.data;
    document.getElementsByClassName('already-stored-keywords')[0].innerHTML = ''
    result.map(item => {
        let li = document.createElement('li');
        let a = document.createElement('a');
        a.href = ""
        a.innerText = item.keyword;
        li.appendChild(a)
        document.getElementsByClassName('already-stored-keywords')[0].appendChild(li);
        a.addEventListener('click', (event) => {
            event.preventDefault()
            sessionStorage.setItem('gk_data', JSON.stringify(item))
            window.location.href = 'keywords.html'
        })

    })
}

async function openDetails(event) {
    event.preventDefault()
    document.getElementsByClassName('store-keyword-data')[0].classList.remove('d-none');
    document.getElementsByClassName('store-keyword-data')[0].classList.add('d-grid')
    let keyword = document.getElementById('searched_keyword').value;
    document.getElementById('stored_keyword').value = keyword;

    getGkData(event)


}


async function saveToDatabase(event) {
    event.preventDefault()
    let keyword = document.getElementById('searched_keyword').value;
    let chapter = document.getElementById('chapter').value;
    let topic = document.getElementById('topic').value;
    let sub_topic = document.getElementById('sub_topic').value;
    let sub_topic_points = document.getElementById('sub_topic_points').value;
    let gk_hindi_keywords = document.getElementById('gk_hindi_keywords').value;
    let some_useful_links = document.getElementById('some_useful_links').value;

    let datatosend = {
        keyword: keyword,
        chapter: chapter,
        topic: topic,
        sub_topic: sub_topic,
        sub_topic_points: sub_topic_points,
        gk_hindi_keywords: gk_hindi_keywords,
        some_useful_links:some_useful_links 
    }

    try {
        let response = await fetch('http://localhost:8000/store-keywords', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datatosend)
        })
        const finalresponse = await response.json()
        console.log(finalresponse)
        if (finalresponse.status === 'ok') {

            Toastify({
                text: "GK Data Saved!",
                duration: 3000,
                destination: "https://github.com/apvarun/toastify-js",
                newWindow: true,
                close: true,
                gravity: "top", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    backgroundColor: "#d63e10",
                },
                onClick: function () { } // Callback after click
            }).showToast();

            getGkData(event)

        }
    } catch (err) {
        console.log(err)
    }
}


async function deleteKeywords(event) {
    event.preventDefault()
    const response = await fetch('http://localhost:8000/delete-keywords')
    const res = await response.json()
    getGkData(event)
    console.log(res)


}


async function updateRecords(event) {

}
