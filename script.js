

const sampleNotes = [
    {
        id: 1,
        type: "dsa",
        category: "Array",
        title: "Two Sum",
        question: "Given an array of integers and a target value, find the indices of two numbers whose sum equals the target.",
        examples: "Example 1:\nInput: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]\n\nExplanation: nums[0] + nums[1] = 2 + 7 = 9.",
        explanation: "We use a HashMap to store each number and its index. For every number, calculate the difference between the target and the current number. If that difference already exists in the map, we have found the answer.",
        code: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];

            if (map.containsKey(diff)) {
                return new int[]{map.get(diff), i};
            }

            map.put(nums[i], i);
        }

        return new int[]{};
    }
}`,
        complexity: "Time: O(n) | Space: O(n)"
    },
    {
        id: 2,
        type: "dsa",
        category: "String",
        title: "Check Palindrome String",
        question: "Write a Java program to check whether a given string is a palindrome. A palindrome reads the same forward and backward.",
        examples: "Input: madam\nOutput: Palindrome\n\nInput: hello\nOutput: Not a palindrome",
        explanation: "Compare characters from the beginning and end of the string. Move both pointers towards the centre. If any pair of characters is different, the string is not a palindrome.",
        code: `public class Main {
    public static void main(String[] args) {
        String str = "madam";
        boolean isPalindrome = true;

        int left = 0;
        int right = str.length() - 1;

        while (left < right) {
            if (str.charAt(left) != str.charAt(right)) {
                isPalindrome = false;
                break;
            }

            left++;
            right--;
        }

        System.out.println(isPalindrome
            ? "Palindrome"
            : "Not a palindrome");
    }
}`,
        complexity: "Time: O(n) | Space: O(1)"
    },
    {
        id: 3,
        type: "interview",
        category: "Core Java",
        title: "What is OOPs in Java?",
        question: "Explain Object-Oriented Programming (OOPs) in Java and describe its four main principles.",
        examples: "Example: A Car class can have properties such as color and speed, and methods such as start() and stop(). An object represents an individual car.",
        explanation: "OOPs stands for Object-Oriented Programming. It is a programming approach based on classes and objects.\n\nThe four main principles are:\n1. Encapsulation – wrapping data and methods together.\n2. Inheritance – acquiring properties from another class.\n3. Polymorphism – one interface with different behaviours.\n4. Abstraction – hiding implementation details and showing essential features.",
        code: "",
        complexity: ""
    },
    {
        id: 4,
        type: "interview",
        category: "Spring Boot",
        title: "What is Spring Boot?",
        question: "What is Spring Boot, and why is it used in Java application development?",
        examples: "Example: We can create a REST API using @RestController and run the application with an embedded server.",
        explanation: "Spring Boot is a Java framework built on top of the Spring ecosystem. It simplifies application development through auto-configuration, starter dependencies and embedded servers. It helps developers create standalone, production-ready applications.",
        code: `@RestController
@RequestMapping("/api")
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello World";
    }
}`,
        complexity: ""
    }
];


let notes;

try {
    const savedNotes = localStorage.getItem("myprep-notes");
    notes = savedNotes ? JSON.parse(savedNotes) : sampleNotes;

    if (!Array.isArray(notes)) {
        notes = sampleNotes;
    }
} catch (error) {
    notes = sampleNotes;
}

function saveNotes() {
    localStorage.setItem("myprep-notes", JSON.stringify(notes));
}


let currentType = "dsa";
let selectedId = null;
let editingId = null;

const questionList = document.getElementById("questionList");
const detailPanel = document.getElementById("detailPanel");
const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");
const listHeading = document.getElementById("listHeading");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");


function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}


document.querySelectorAll(".nav-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        currentType = button.dataset.type;
        selectedId = null;

        document.querySelectorAll(".nav-btn").forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const isDSA = currentType === "dsa";

        pageTitle.textContent = isDSA
            ? "DSA Questions"
            : "Interview Notes";

        pageDescription.textContent = isDSA
            ? "Keep your coding problems and solutions together."
            : "Your prepared technical and HR interview answers.";

        listHeading.textContent = isDSA
            ? "Coding Questions"
            : "Interview Questions";

        searchInput.value = "";

        updateCategoryFilter();
        renderNotes();

    });

});


function updateCategoryFilter() {

    const categories = [
        ...new Set(
            notes
                .filter(note => note.type === currentType)
                .map(note => note.category)
                .filter(Boolean)
        )
    ].sort();

    categoryFilter.innerHTML =
        '<option value="all">All Topics</option>';

    categories.forEach(function(category) {

        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);

    });

}


function renderNotes() {

    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filteredNotes = notes.filter(function(note) {

        const matchesType = note.type === currentType;

        const matchesCategory =
            category === "all" || note.category === category;

        const matchesSearch =
            [
                note.title,
                note.category,
                note.question,
                note.explanation
            ].join(" ").toLowerCase().includes(search);

        return matchesType && matchesCategory && matchesSearch;

    });

    questionList.innerHTML = "";

    if (filteredNotes.length === 0) {

        questionList.innerHTML = `
            <div class="empty-list">
                <p>No questions found.</p>
                <p>Add a question to your notebook.</p>
            </div>
        `;

        detailPanel.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📖</div>
                <h2>No question selected</h2>
                <p>Choose another question or add a new one.</p>
            </div>
        `;

        return;
    }

    if (!filteredNotes.some(note => note.id === selectedId)) {
        selectedId = filteredNotes[0].id;
    }

    filteredNotes.forEach(function(note) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "question-item";

        if (note.id === selectedId) {
            button.classList.add("selected");
        }

        button.innerHTML = `
            <strong>${escapeHTML(note.title)}</strong>
            <small>${escapeHTML(note.category)}</small>
        `;

        button.addEventListener("click", function() {
            selectedId = note.id;
            renderNotes();
        });

        questionList.appendChild(button);

    });

    renderDetails();

}


function renderDetails() {

    const note = notes.find(item => item.id === selectedId);

    if (!note) return;

    let detailsHTML = `
        <div class="detail-actions">
            <button class="small-btn" id="editBtn">✎ Edit</button>
            <button class="small-btn" id="deleteBtn">Delete</button>
        </div>

        <span class="topic-label">${escapeHTML(note.category)}</span>

        <h2>${escapeHTML(note.title)}</h2>

        <h3>Question / Description</h3>
        <p>${escapeHTML(note.question)}</p>
    `;

    if (note.examples) {
        detailsHTML += `
            <h3>Examples</h3>
            <p>${escapeHTML(note.examples)}</p>
        `;
    }

    if (note.explanation) {
        detailsHTML += `
            <h3>${note.type === "interview" ? "Answer / Explanation" : "Explanation"}</h3>
            <p>${escapeHTML(note.explanation)}</p>
        `;
    }

    if (note.code) {
        detailsHTML += `
            <h3>Java Code</h3>
            <pre><code>${escapeHTML(note.code)}</code></pre>
            <button class="small-btn" id="copyCodeBtn">Copy Code</button>
        `;
    }

    if (note.complexity) {
        detailsHTML += `
            <h3>Time & Space Complexity</h3>
            <p>${escapeHTML(note.complexity)}</p>
        `;
    }

    detailPanel.innerHTML = detailsHTML;

    document.getElementById("editBtn").addEventListener("click", function() {
        openForm(note);
    });

    document.getElementById("deleteBtn").addEventListener("click", function() {

        if (confirm("Delete this question permanently?")) {

            notes = notes.filter(item => item.id !== note.id);
            saveNotes();
            updateCategoryFilter();
            renderNotes();

        }

    });

    const copyButton = document.getElementById("copyCodeBtn");

    if (copyButton) {

        copyButton.addEventListener("click", async function() {

            try {
                await navigator.clipboard.writeText(note.code);
                copyButton.textContent = "Copied!";
            } catch (error) {
                alert("Could not copy automatically. Please select and copy the code.");
            }

        });

    }

}


const modal = document.getElementById("questionModal");
const questionForm = document.getElementById("questionForm");

function openForm(note = null) {

    editingId = note ? note.id : null;

    document.getElementById("formTitle").textContent =
        note ? "Edit Question" : "Add a Question";

    document.getElementById("noteType").value =
        note ? note.type : currentType;

    document.getElementById("noteCategory").value =
        note ? note.category : "";

    document.getElementById("noteTitle").value =
        note ? note.title : "";

    document.getElementById("noteQuestion").value =
        note ? note.question : "";

    document.getElementById("noteExamples").value =
        note ? note.examples : "";

    document.getElementById("noteExplanation").value =
        note ? note.explanation : "";

    document.getElementById("noteCode").value =
        note ? note.code : "";

    document.getElementById("noteComplexity").value =
        note ? note.complexity : "";

    modal.classList.remove("hidden");

}

document.getElementById("addBtn").addEventListener("click", function() {
    openForm();
});

function closeForm() {
    modal.classList.add("hidden");
    questionForm.reset();
    editingId = null;
}

document.getElementById("closeModal").addEventListener("click", closeForm);
document.getElementById("cancelBtn").addEventListener("click", closeForm);


questionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const questionData = {
        id: editingId ?? Date.now(),
        type: document.getElementById("noteType").value,
        category: document.getElementById("noteCategory").value.trim(),
        title: document.getElementById("noteTitle").value.trim(),
        question: document.getElementById("noteQuestion").value.trim(),
        examples: document.getElementById("noteExamples").value.trim(),
        explanation: document.getElementById("noteExplanation").value.trim(),
        code: document.getElementById("noteCode").value,
        complexity: document.getElementById("noteComplexity").value.trim()
    };

    if (!questionData.category || !questionData.title || !questionData.question) {
        alert("Please fill in the category, title and question.");
        return;
    }

    if (editingId !== null) {

        notes = notes.map(function(note) {
            return note.id === editingId ? questionData : note;
        });

    } else {

        notes.push(questionData);

    }

    currentType = questionData.type;
    selectedId = questionData.id;

    document.querySelectorAll(".nav-btn").forEach(function(button) {
        button.classList.toggle(
            "active",
            button.dataset.type === currentType
        );
    });

    closeForm();
    saveNotes();

    searchInput.value = "";
    updateCategoryFilter();
    renderNotes();

});


searchInput.addEventListener("input", renderNotes);
categoryFilter.addEventListener("change", renderNotes);


const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("myprep-theme") === "dark") {
    document.body.classList.add("dark");
}

function updateThemeButton() {
    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
}

updateThemeButton();

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("myprep-theme", theme);

    updateThemeButton();

});


updateCategoryFilter();
renderNotes();
