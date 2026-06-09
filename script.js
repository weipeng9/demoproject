const tabs = document.querySelectorAll(".tab");
const forms = document.querySelectorAll(".auth-form");

const messages = {
  valueMissing: "这里还没有填写。",
  typeMismatch: "请输入有效的邮箱地址。",
  tooShort: "内容长度不够。",
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;

    tabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    forms.forEach((form) => {
      form.classList.toggle("is-active", form.dataset.form === target);
      clearFormState(form);
    });
  });
});

forms.forEach((form) => {
  form.addEventListener("input", (event) => {
    const field = event.target.closest(".field");
    if (field) {
      setFieldError(field, "");
    }

    form.querySelector(".form-status").textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFormState(form);

    const isValid = validateForm(form);
    if (!isValid) {
      return;
    }

    const status = form.querySelector(".form-status");
    status.textContent = form.dataset.form === "login" ? "登录成功，这是一个演示反馈。" : "注册成功，这是一个演示反馈。";
    form.reset();
  });
});

function validateForm(form) {
  let isValid = true;
  const inputs = form.querySelectorAll("input");

  inputs.forEach((input) => {
    if (!input.checkValidity()) {
      const field = input.closest(".field");
      if (field) {
        setFieldError(field, getValidationMessage(input));
      }
      isValid = false;
    }
  });

  if (form.dataset.form === "register") {
    const password = form.elements.password;
    const confirmPassword = form.elements.confirmPassword;

    if (password.value && confirmPassword.value && password.value !== confirmPassword.value) {
      setFieldError(confirmPassword.closest(".field"), "两次输入的密码不一致。");
      isValid = false;
    }

    if (!form.elements.terms.checked) {
      form.querySelector(".form-status").textContent = "请先同意服务条款。";
      isValid = false;
    }
  }

  return isValid;
}

function getValidationMessage(input) {
  const validity = input.validity;

  if (validity.valueMissing) {
    return messages.valueMissing;
  }

  if (validity.typeMismatch) {
    return messages.typeMismatch;
  }

  if (validity.tooShort) {
    return `至少需要 ${input.minLength} 个字符。`;
  }

  return messages.tooShort;
}

function setFieldError(field, message) {
  field.classList.toggle("has-error", Boolean(message));
  field.querySelector(".error-message").textContent = message;
}

function clearFormState(form) {
  form.querySelectorAll(".field").forEach((field) => setFieldError(field, ""));
  form.querySelector(".form-status").textContent = "";
}
