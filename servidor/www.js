// www.vetrynlabs.com.br existe só para levar ao endereço principal.
export default {
  fetch(pedido) {
    const destino = new URL(pedido.url);
    destino.protocol = 'https:';
    destino.hostname = 'vetrynlabs.com.br';
    return Response.redirect(destino, 301);
  },
};
