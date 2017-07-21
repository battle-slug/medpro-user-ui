'use strict';

(function() {
  var form = document.querySelector('#form-user-rating');
  var formItems =  document.querySelectorAll('input, textarea');
  var spinner = document.querySelector('#spinner');
  var alertPopup = document.querySelectorAll('.alert');
  var closeWindowButton = document.querySelector('.alert .btn--center');
  var closeWindowCross = document.querySelector('.alert__close');

  var showSpinner = function() {
    spinner.classList.remove('invisible');
  };

  var hideSpinner = function() {
    spinner.classList.add('invisible');
  };

  var getFormData = function() {
    var dataValues = {};
    for(var i = 0; i < formItems.length; i++) {
      if(formItems[i].checked || formItems[i].value.length > 1) {
        dataValues[formItems[i].name] = formItems[i].value;
      };
    }
    return dataValues;
  };

  // var getFormData = function() {
  //   for(var i = 0; i < formItems.length; i++) {
  //     if(formItems[i].checked || formItems[i].value.length > 1) {
  //       dataValues.append(formItems[i].name, formItems[i].value);
  //     };
  //   }
  // }

  var showMessage = function(name, header, text) {
    var headerNode = document.querySelector('#' + name + '-header');
    while (headerNode.firstChild) {
      headerNode.removeChild(headerNode.firstChild);
    }
    headerNode.innerHTML = header;
    var textNode = document.querySelector('#' + name + '-text');
    while (textNode.firstChild) {
      textNode.removeChild(textNode.firstChild);
    }
    textNode.innerHTML = text;
    var alertElement = document.querySelector('#' + name + '-alert');
    alertElement.classList.remove('invisible');

    if(name === 'success') {
      closeWindowButton.style.display = 'none'; //We don't add class .invisible, cause it can't overwrite another styles
      closeWindowCross.style.display = 'none';
    } else {
      closeAlert(name);
    }
  };

  var closeAlert = function(name) {
    var closeAlertElement = function(event) {
      var element = event.target.parentNode;
      if(element.classList.contains('btn') || element.classList.contains('alert__close') || element.tagName === 'BODY') {
        hideMessage(name);
      }
    };
    var onDocumentKeyDown = function(event) {
      if(event.keyCode === 27) {
        hideMessage(name);
      }
    };
    for(var i = 0; i < alertPopup.length; i++) {
      alertPopup[i].addEventListener('click', closeAlertElement);
    }
    document.addEventListener('keydown', onDocumentKeyDown);
  };


  var hideMessage = function(name) {
    var headerNode = document.querySelector('#' + name + '-header');
    while (headerNode.firstChild) {
      headerNode.removeChild(headerNode.firstChild);
    }
    var textNode = document.querySelector('#' + name + '-text');
    while (textNode.firstChild) {
      textNode.removeChild(textNode.firstChild);
    }
    var alertElement = document.querySelector('#' + name + '-alert');
    alertElement.classList.add('invisible');
  };

  var redirectMain = function(delay) {
    setTimeout('document.location.href="/"', delay);
  };

  var saveScores = function(event) {
    event.preventDefault();
    showSpinner();
    // console.log('getFormData', JSON.stringify(getFormData()));

    $.ajax({
      url: '/',
      dataType: 'json',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': ''
      },
      type: 'POST',
      data: JSON.stringify(getFormData()),
      cache: false,
      processData: false,
      contentType: false,
      success: function (data) {
        hideSpinner();
        showMessage('success', 'Sucesso',
        'O seu comentário foi recebido. Você será redirecionado para a página principal em 5 segundos. Se você não for redirecionado automaticamente, então clique <a href="/">aqui</a>');
        redirectMain(5000);
      }.bind(this),
      error: function (xhr, status, err) {
        hideSpinner();
        showMessage('fail', 'Erro', 'A sua avaliação não pode ser enviada agora, tente novamente mais tarde. Entre em contato conosco através do nosso formulário de comentários se o erro persistir.');
      }.bind(this)
    });
  };

  form.addEventListener('submit', saveScores);
}());
