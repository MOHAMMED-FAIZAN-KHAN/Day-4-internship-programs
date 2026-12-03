$(function() {
    let toastTimer;

    function updateCount() {
        const count = $("#studentList li").length;
        $("#count").text(count);
        $("#emptyState").toggle(count === 0);
    }

    function showToast(title, message) {
        $("#toastTitle").text(title);
        $("#toastMessage").text(message);
        $("#toast").addClass("show");

        clearTimeout(toastTimer);
        toastTimer = setTimeout(function() {
            $("#toast").removeClass("show");
        }, 3200);
    }

    $("#closeToast").click(function() {
        clearTimeout(toastTimer);
        $("#toast").removeClass("show");
    });

    $("#studentForm").submit(function(e) {
        e.preventDefault();

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "") {
            $("#message").text("Please enter the student's name.");
            $("#name").focus();
            return;
        }

        if (!pattern.test(email)) {
            $("#message").text("Please enter a valid email address.");
            $("#email").focus();
            return;
        }

        $("#message").text("");

        const item = $("<li>");
        const nameCell = $("<span>").addClass("student-name");
        const initials = name.split(/\s+/).map(function(part) {
            return part.charAt(0);
        }).slice(0, 2).join("").toUpperCase();

        $("<span>").addClass("student-avatar").text(initials).appendTo(nameCell);
        $("<span>").text(name).appendTo(nameCell);
        nameCell.appendTo(item);

        $("<span>").addClass("student-email").text(email).appendTo(item);

        $("<button>", { type: "button" })
            .text("Delete")
            .addClass("delete")
            .appendTo(item);

        $("#studentList").append(item);
        $("#studentList").is(":visible") || $("#studentList").show();
        $("#toggle").text("Hide records");

        $("#studentForm")[0].reset();
        $("#name").focus();
        updateCount();
        showToast("Student added", name + " was added successfully.");
    });

    $("#studentList").on("click", ".delete", function() {
        const name = $(this).siblings(".student-name").text().trim();

        $(this).closest("li").fadeOut(300, function() {
            $(this).remove();
            updateCount();
            showToast("Student removed", name + " was deleted.");
        });
    });

    $("#toggle").click(function() {
        $("#studentList").slideToggle(350);
        $("#emptyState").slideToggle(350);

        const isHidden = $(this).text() === "Show records";
        $(this).text(isHidden ? "Hide records" : "Show records");
    });

    updateCount();
});
