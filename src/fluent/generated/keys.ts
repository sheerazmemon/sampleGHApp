import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '0453d902271b49ffa7e6a87ac09b571f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b98df4853fd84309b027ef6ddafabc78'
                    }
                    sample_gh_col: {
                        table: 'sp_column'
                        id: 'b6673474a8654047b71192181a975188'
                    }
                    sample_gh_container: {
                        table: 'sp_container'
                        id: '6856415a648f4311b3aef94eced6342b'
                    }
                    sample_gh_instance: {
                        table: 'sp_instance'
                        id: 'd798d7ecea3f447cafc65428f55b93f2'
                    }
                    sample_gh_message_widget: {
                        table: 'sp_widget'
                        id: '2a649afd55df4f389049397ba326f56c'
                    }
                    sample_gh_row: {
                        table: 'sp_row'
                        id: '6bcfd418aec24f2e8894281e901388e3'
                    }
                }
                composite: [
                    {
                        table: 'sp_page'
                        id: 'f8b2ceb3b7ff4fe49a192216fe38472f'
                        key: {
                            id: 'sample-gh-home'
                        }
                    },
                ]
            }
        }
    }
}
