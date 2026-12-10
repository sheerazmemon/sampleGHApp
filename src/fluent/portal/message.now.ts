import '@servicenow/sdk/global'
import { SPWidget, SPPage } from '@servicenow/sdk/core'

export const messageWidget = SPWidget({
  $id: Now.ID['sample_gh_message_widget'],
  name: 'Sample GH Message',
  id: 'sample-gh-message',
  htmlTemplate: Now.include('./message-widget.html'),
  serverScript: Now.include('./message-widget-server.js'),
  clientScript: Now.include('./message-widget-client.js'),
})

export const messagePage = SPPage({
  pageId: 'sample-gh-home',
  title: 'Sample GH App',
  public: true,
  containers: [
    {
      $id: Now.ID['sample_gh_container'],
      name: 'Main',
      width: 'container',
      order: 1,
      rows: [
        {
          $id: Now.ID['sample_gh_row'],
          order: 1,
          columns: [
            {
              $id: Now.ID['sample_gh_col'],
              size: 12,
              sizeXs: 12,
              instances: [
                {
                  $id: Now.ID['sample_gh_instance'],
                  widget: messageWidget,
                  order: 1,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
})
