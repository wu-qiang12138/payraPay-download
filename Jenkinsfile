pipeline{
    agent any
    stages{
        stage("Ready"){
            steps {
                sh """
                    pwd
                """
            }
        }

        stage("Build"){
            steps {
                sh """
                    source /etc/profile
                    source ~/.bashrc
                    nvm use 14.15.0
                    npm install
                    npm run buildpro
                """
            }
        }

    }
}
