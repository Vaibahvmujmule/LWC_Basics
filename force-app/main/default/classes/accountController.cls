public with sharing class accountController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getTopAcc (){
        List<Account> accList = [
            SELECT Id, Name, Phone
            FROM Account
            ORDER BY CreatedDate DESC
            LIMIT 5
        ];
        return accList;
    }
}
