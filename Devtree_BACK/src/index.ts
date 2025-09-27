import server from './server'; //Importamos el servidor
import colors from 'colors'; //Importamos colors para colorear la consola

const port = process.env.PORT || 4000

server.listen(4000, () => {
    console.log(colors.magenta(`Server running on port ${port}`));
}) 