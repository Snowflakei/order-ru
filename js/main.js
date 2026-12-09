const wrapper = document.querySelector(".jobs-tbody")
const actionMenu = document.querySelector(".action-menu")
const editBtn = document.querySelector(".action-menu-edit-btn")
const removeBtn = document.querySelector(".action-menu-remove-btn")

const openCreateBtn = document.querySelector("#openCreateModalBtn")
const modalMenu = document.querySelector(".modal-menu")
const modalTitle = document.querySelector(".modal-menu-title")
const modalForm = document.querySelector(".modal-menu-form")
const cancelModalBtn = document.querySelector(".modal-menu-cancel-btn")
const submitModalBtn = document.querySelector(".modal-menu-submit-btn")

const url = "https://6b178912130972d84bdc0c8f.mockapi.io/jobsorder"

let currentId = null
let editId = null

function getUser() {
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            renderOrders(data)
        })
}

function renderOrders(orders) {
    wrapper.innerHTML = ""
    orders.forEach((item) => {
        wrapper.innerHTML += `
            <tr>
                <td>
                    <button type="button" class="action-btn" data-id="${item.id}">
                        <i class="fa-solid fa-ellipsis"></i>
                    </button>
                </td>
                <td>
                    <p class="number">${item.id}</p>
                    <h4 class="date">${item.fulldate}</h4>
                    <p class="time">${item.time}</p>
                </td>
                <td>
                    <h4 class="edit-date">${item.date_install}</h4>
                    <h3 class="place-name">${item.trs_name}</h3>
                </td>
                <td class="work-type">${item.job_type}</td>
                <td>
                    <p class="importance ${item.importance === "high" ? "high-order" : item.importance === "medium" ? "medium-order" : item.importance === "low" ? "low-order" : ""}">${item.importance === "high" ? "Высокая 24 ч" : item.importance === "medium" ? "Текущая 48 ч" : item.importance === "low" ? "Низкая 52 ч" : "Не указано"}</p>
                </td>
                <td>${item.brand}</td>
                <td>${item.print_place}</td>
                <td>
                    <a href="${item.image}" class="photo-badge">
                        <img src="${item.image}" alt="Фото">
                    </a>
                </td>
                <td>${item.manager_name}</td>
                <td>${item.woker_name}</td>
                <td class="price-cell">
                    <p class="price">${item.price}</p>
                    <p class="admin-price"><span>адм.</span><br>${item.admin_price}</p>
                </td>
                <td class="status">
                    <select name="select-status" class="status-select ${item.status ? "completed" : "waiting"}">
                        <option value="in-waiting">В ожидании</option>
                        <option value="completed">Выполнено</option>
                        <option value="accepted">Принято</option>
                    </select>
                </td>
                <td class="comment">
                    <span>монтажнику</span>
                    <p>${item.comment}</p>
                </td>
            </tr>
        `
    })

    const actionBtns = document.querySelectorAll(".action-btn")
    actionBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation()
            const rect = btn.getBoundingClientRect()
            currentId = btn.dataset.id
            actionMenu.style.top = rect.bottom + 4 + "px"
            actionMenu.style.left = rect.left + "px"
            actionMenu.classList.add("is-open")
        })
    })
}

document.addEventListener("click", () => {
    actionMenu.classList.remove("is-open")
})

openCreateBtn.addEventListener("click", () => {
    editId = null
    modalForm.reset()
    modalTitle.textContent = "Новый заказ"
    submitModalBtn.textContent = "Добавить"
    modalMenu.classList.add("is-open")
})

cancelModalBtn.addEventListener("click", () => {
    modalMenu.classList.remove("is-open")
})

editBtn.addEventListener("click", () => {
    fetch(`${url}/${currentId}`)
        .then((res) => res.json())
        .then((order) => {
            editId = order.id
            modalForm.reset()
            modalTitle.textContent = "Редактировать заказ"
            submitModalBtn.textContent = "Сохранить"
            modalForm.date_install.value = order.date_install
            modalForm.trs_name.value = order.trs_name
            modalForm.print_place.value = order.print_place
            modalForm.importance.value = order.importance
            modalForm.woker_name.value = order.woker_name
            modalForm.job_type.value = order.job_type
            modalForm.brand.value = order.brand
            modalForm.image.value = order.image
            modalForm.price.value = order.price
            modalForm.admin_price.value = order.admin_price
            actionMenu.classList.remove("is-open")
            modalMenu.classList.add("is-open")
        })
})

removeBtn.addEventListener("click", () => {
    fetch(`${url}/${currentId}`, {
        method: "DELETE"
    }).then(() => {
        actionMenu.classList.remove("is-open")
        getUser()
    })
})

modalForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const obj = new FormData(modalForm)
    const formData = Object.fromEntries(obj)
    const now = new Date()
    const orderData = {
        ...formData,
        fulldate: now.toLocaleDateString("uz-UZ"),
        time: now.toTimeString().slice(0, 8),
    }
    if (editId) {
        fetch(`${url}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderData)
        }).then(() => {
            modalMenu.classList.remove("is-open")
            getUser()
        })
    } else {
        fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderData)
        }).then(() => {
            modalMenu.classList.remove("is-open")
            getUser()
        })
    }
})

getUser()